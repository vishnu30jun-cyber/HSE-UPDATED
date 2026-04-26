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

    if (filters?.severity) {
      query = query.andWhere('incident.severity = :severity', { severity: filters.severity });
    }

    if (filters?.search) {
      query = query.andWhere(
        '(incident.title ILIKE :search OR incident.incidentId ILIKE :search OR incident.description ILIKE :search)',
        { search: `%${filters.search}%` },
      );
    }

    if (filters?.dateFrom) {
      query = query.andWhere('incident.date >= :dateFrom', { dateFrom: filters.dateFrom });
    }

    if (filters?.dateTo) {
      query = query.andWhere('incident.date <= :dateTo', { dateTo: filters.dateTo });
    }

    const skip = (page - 1) * limit;
    const [data, total] = await query.skip(skip).take(limit).orderBy('incident.createdAt', 'DESC').getManyAndCount();

    return { data, total };
  }
}
