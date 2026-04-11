import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Incident } from '../entities/incident.entity';

@Injectable()
export class IncidentRepository extends Repository<Incident> {
  constructor(private dataSource: DataSource) {
    super(Incident, dataSource.createEntityManager());
  }

  async findByStatus(status: string): Promise<Incident[]> {
    return this.find({ where: { status: status as any } });
  }

  async findByCategory(category: string): Promise<Incident[]> {
    return this.find({ where: { category: category as any } });
  }

  async findWithPagination(page: number, limit: number, filters?: any) {
    let query = this.createQueryBuilder('incident')
      .leftJoinAndSelect('incident.createdBy', 'user')
      .leftJoinAndSelect('incident.attachments', 'attachments');

    if (filters?.status) {
      query = query.andWhere('incident.status = :status', { status: filters.status });
    }

    if (filters?.category) {
      query = query.andWhere('incident.category = :category', { category: filters.category });
    }

    if (filters?.location) {
      query = query.andWhere('incident.location ILIKE :location', { location: `%${filters.location}%` });
    }

    const skip = (page - 1) * limit;
    const [data, total] = await query.skip(skip).take(limit).orderBy('incident.createdAt', 'DESC').getManyAndCount();

    return { data, total };
  }
}
