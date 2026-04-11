import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Observation } from './entities/observation.entity';
import { Repository } from 'typeorm';
import { CreateObservationDto, UpdateObservationDto } from './dto/observation.dto';
import { v4 as uuid } from 'uuid';

@Injectable()
export class ObservationService {
  constructor(
    @InjectRepository(Observation)
    private observationRepository: Repository<Observation>,
  ) {}

  async createObservation(createObservationDto: CreateObservationDto, userId: string): Promise<any> {
    const observationId = `OBS-${uuid().substring(0, 8).toUpperCase()}`;

    const observation = this.observationRepository.create({
      id: uuid(),
      observationId,
      ...createObservationDto,
      createdById: userId,
      status: 'OPEN',
    });

    return this.observationRepository.save(observation);
  }

  async getObservationById(id: string): Promise<any> {
    const obs = await this.observationRepository.findOne({ where: { id }, relations: ['createdBy'] });
    if (!obs) throw new NotFoundException('Observation not found');
    return obs;
  }

  async getAllObservations(page: number, limit: number, filters?: any): Promise<any> {
    let query = this.observationRepository.createQueryBuilder('obs').leftJoinAndSelect('obs.createdBy', 'user');

    if (filters?.type) query = query.andWhere('obs.type = :type', { type: filters.type });
    if (filters?.status) query = query.andWhere('obs.status = :status', { status: filters.status });

    const skip = (page - 1) * limit;
    const [data, total] = await query.skip(skip).take(limit).orderBy('obs.createdAt', 'DESC').getManyAndCount();

    return { data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
  }

  async updateObservation(id: string, updateObservationDto: UpdateObservationDto): Promise<any> {
    const obs = await this.getObservationById(id);
    Object.assign(obs, updateObservationDto);
    return this.observationRepository.save(obs);
  }
}
