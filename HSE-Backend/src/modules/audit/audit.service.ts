import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Audit, AuditItem, NonConformance } from './entities/audit.entity';
import { Repository } from 'typeorm';
import { CreateAuditDto, UpdateAuditDto, RecordAuditFindingDto, CreateNCDto } from './dto/audit.dto';
import { v4 as uuid } from 'uuid';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(Audit)
    private auditRepository: Repository<Audit>,
    @InjectRepository(AuditItem)
    private auditItemRepository: Repository<AuditItem>,
    @InjectRepository(NonConformance)
    private ncRepository: Repository<NonConformance>,
  ) {}

  async createAudit(createAuditDto: CreateAuditDto, userId: string): Promise<any> {
    const auditId = `AUD-${uuid().substring(0, 8).toUpperCase()}`;
    const { checklistItems, ...rest } = createAuditDto;

    const audit = this.auditRepository.create({
      id: uuid(),
      auditId,
      ...rest,
      auditorId: userId,
      status: 'SCHEDULED',
      scheduledDate: new Date(),
    });

    const savedAudit = await this.auditRepository.save(audit);

    // Create checklist items
    for (const item of checklistItems) {
      const auditItem = this.auditItemRepository.create({
        id: uuid(),
        ...item,
        auditId: savedAudit.id,
      });
      await this.auditItemRepository.save(auditItem);
    }

    return this.getAuditById(savedAudit.id);
  }

  async getAuditById(id: string): Promise<any> {
    const audit = await this.auditRepository.findOne({
      where: { id },
      relations: ['auditor', 'items', 'nonConformances'],
    });
    if (!audit) throw new NotFoundException('Audit not found');
    return audit;
  }

  async getAllAudits(page: number, limit: number, filters?: any): Promise<any> {
    let query = this.auditRepository.createQueryBuilder('audit');

    if (filters?.status) query = query.andWhere('audit.status = :status', { status: filters.status });
    if (filters?.department) query = query.andWhere('audit.department = :department', { department: filters.department });

    const skip = (page - 1) * limit;
    const [data, total] = await query.skip(skip).take(limit).orderBy('audit.createdAt', 'DESC').getManyAndCount();

    return { data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
  }

  async updateAudit(id: string, updateAuditDto: UpdateAuditDto): Promise<any> {
    const audit = await this.getAuditById(id);
    Object.assign(audit, updateAuditDto);
    await this.auditRepository.save(audit);
    return this.getAuditById(id);
  }

  async recordFinding(recordFindingDto: RecordAuditFindingDto): Promise<any> {
    const auditItem = await this.auditItemRepository.findOne({
      where: { id: recordFindingDto.auditItemId },
    });
    if (!auditItem) throw new NotFoundException('Audit item not found');

    auditItem.finding = recordFindingDto.finding;
    auditItem.notes = recordFindingDto.notes;
    auditItem.evidence = recordFindingDto.evidence;

    return this.auditItemRepository.save(auditItem);
  }

  async createNonConformance(createNCDto: CreateNCDto): Promise<any> {
    const ncId = `NC-${uuid().substring(0, 8).toUpperCase()}`;
    const nc = this.ncRepository.create({
      id: uuid(),
      ncId,
      ...createNCDto,
      status: 'OPEN',
    });
    return this.ncRepository.save(nc);
  }

  async getNonConformances(auditId: string): Promise<any[]> {
    return this.ncRepository.find({ where: { auditId } });
  }
}
