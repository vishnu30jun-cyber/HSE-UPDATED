import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CAPA } from './entities/capa.entity';
import { Repository } from 'typeorm';
import { CreateCAPADto, UpdateCAPADto } from './dto/capa.dto';
import { v4 as uuid } from 'uuid';

@Injectable()
export class CAPAService {
  constructor(
    @InjectRepository(CAPA)
    private capaRepository: Repository<CAPA>,
  ) {}

  async createCAPAFromIncident(incidentId: string, title: string, assignedToId: string): Promise<any> {
    const capaId = `CAPA-${uuid().substring(0, 8).toUpperCase()}`;
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 30); // 30 days from now

    const capa = this.capaRepository.create({
      id: uuid(),
      capaId,
      title,
      incidentId,
      assignedToId,
      dueDate,
      status: 'PENDING',
    });

    return this.capaRepository.save(capa);
  }

  async createCAPAManually(createCAPADto: CreateCAPADto): Promise<any> {
    const capaId = `CAPA-${uuid().substring(0, 8).toUpperCase()}`;

    const capa = this.capaRepository.create({
      id: uuid(),
      capaId,
      ...createCAPADto,
      status: 'PENDING',
    });

    return this.capaRepository.save(capa);
  }

  async getCAPAById(id: string): Promise<any> {
    const capa = await this.capaRepository.findOne({ where: { id }, relations: ['assignedTo', 'incident'] });
    if (!capa) throw new NotFoundException('CAPA not found');
    return capa;
  }

  async getAllCAPAs(page: number, limit: number, filters?: any): Promise<any> {
    let query = this.capaRepository.createQueryBuilder('capa').leftJoinAndSelect('capa.assignedTo', 'user');

    if (filters?.status) {
      query = query.andWhere('capa.status = :status', { status: filters.status });
    }

    if (filters?.assignedToId) {
      query = query.andWhere('capa.assignedToId = :assignedToId', { assignedToId: filters.assignedToId });
    }

    const skip = (page - 1) * limit;
    const [data, total] = await query.skip(skip).take(limit).orderBy('capa.createdAt', 'DESC').getManyAndCount();

    return {
      data,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async updateCAPAProgress(id: string, updateCAPADto: UpdateCAPADto): Promise<any> {
    const capa = await this.getCAPAById(id);
    Object.assign(capa, updateCAPADto);

    if (updateCAPADto.status === 'COMPLETED') {
      capa.completionDate = new Date();
      capa.progressPercentage = 100;
    }

    return this.capaRepository.save(capa);
  }

  async getOpenCAPAsCount(): Promise<number> {
    return this.capaRepository.count({
      where: [{ status: 'PENDING' as any }, { status: 'IN_PROGRESS' as any }],
    });
  }

  async getOverdueCAPAs(): Promise<any[]> {
    return this.capaRepository
      .createQueryBuilder('capa')
      .where('capa.dueDate < :now AND capa.status != :completed', { now: new Date(), completed: 'COMPLETED' })
      .getMany();
  }
}
