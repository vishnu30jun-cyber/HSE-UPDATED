import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RiskAssessment, HIRAHazard } from './entities/hira.entity';
import { Repository } from 'typeorm';
import { CreateHIRADto, UpdateHIRADto } from './dto/hira.dto';
import { v4 as uuid } from 'uuid';

@Injectable()
export class HIRAService {
  constructor(
    @InjectRepository(RiskAssessment)
    private riskAssessmentRepository: Repository<RiskAssessment>,
    @InjectRepository(HIRAHazard)
    private hazardRepository: Repository<HIRAHazard>,
  ) {}

  async createHIRA(createHIRADto: CreateHIRADto, userId: string): Promise<any> {
    const assessmentId = `HIRA-${uuid().substring(0, 8).toUpperCase()}`;
    const { hazards, ...rest } = createHIRADto;

    const assessment = this.riskAssessmentRepository.create({
      id: uuid(),
      assessmentId,
      ...rest,
      createdById: userId,
      status: 'DRAFT',
      date: new Date(),
    });

    const savedAssessment = await this.riskAssessmentRepository.save(assessment);

    // Create hazards
    for (const hazardData of hazards) {
      const hazardRiskLevel = this.calculateRiskLevel(hazardData.likelihood, hazardData.severity);
      const hazard = this.hazardRepository.create({
        id: uuid(),
        ...hazardData,
        assessmentId: savedAssessment.id,
        riskLevel: hazardRiskLevel,
      });
      await this.hazardRepository.save(hazard);
    }

    return this.getHIRAById(savedAssessment.id);
  }

  async getHIRAById(id: string): Promise<any> {
    const hira = await this.riskAssessmentRepository.findOne({
      where: { id },
      relations: ['createdBy', 'hazards'],
    });
    if (!hira) throw new NotFoundException('HIRA not found');
    return hira;
  }

  async getAllHIRAs(page: number, limit: number, filters?: any): Promise<any> {
    let query = this.riskAssessmentRepository.createQueryBuilder('ra');

    if (filters?.status) query = query.andWhere('ra.status = :status', { status: filters.status });
    if (filters?.department) query = query.andWhere('ra.department = :department', { department: filters.department });

    const skip = (page - 1) * limit;
    const [data, total] = await query.skip(skip).take(limit).orderBy('ra.createdAt', 'DESC').getManyAndCount();

    return { data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
  }

  async updateHIRA(id: string, updateHIRADto: UpdateHIRADto): Promise<any> {
    const hira = await this.getHIRAById(id);
    Object.assign(hira, updateHIRADto);
    await this.riskAssessmentRepository.save(hira);
    return this.getHIRAById(id);
  }

  private calculateRiskLevel(likelihood: number, severity: number): 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' {
    const riskScore = likelihood * severity;
    if (riskScore >= 20) return 'CRITICAL';
    if (riskScore >= 12) return 'HIGH';
    if (riskScore >= 6) return 'MEDIUM';
    return 'LOW';
  }
}
