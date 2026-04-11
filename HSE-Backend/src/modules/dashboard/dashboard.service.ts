import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Incident } from '@modules/incident/entities/incident.entity';
import { CAPA } from '@modules/capa/entities/capa.entity';
import { Training } from '@modules/training/entities/training.entity';
import { Audit } from '@modules/audit/entities/audit.entity';
import { Observation } from '@modules/observation/entities/observation.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Incident)
    private incidentRepository: Repository<Incident>,
    @InjectRepository(CAPA)
    private capaRepository: Repository<CAPA>,
    @InjectRepository(Training)
    private trainingRepository: Repository<Training>,
    @InjectRepository(Audit)
    private auditRepository: Repository<Audit>,
    @InjectRepository(Observation)
    private observationRepository: Repository<Observation>,
  ) {}

  async getDashboardKPIs(): Promise<any> {
    // Get counts
    const totalIncidents = await this.incidentRepository.count();
    const openIncidents = await this.incidentRepository.count({ where: { status: 'OPEN' } });
    const closedIncidents = await this.incidentRepository.count({ where: { status: 'CLOSED' } });

    const totalCapas = await this.capaRepository.count();
    const openCapas = await this.capaRepository.count({
      where: [{ status: 'PENDING' as any }, { status: 'IN_PROGRESS' as any }],
    });
    const completedCapas = await this.capaRepository.count({ where: { status: 'COMPLETED' } });

    // CAPA status distribution
    const capaStatusData = await this.capaRepository
      .createQueryBuilder('capa')
      .select('capa.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('capa.status')
      .getRawMany();

    const totalTrainings = await this.trainingRepository.count();
    const completedTrainings = await this.trainingRepository.count({ where: { status: 'COMPLETED' } });

    const totalAudits = await this.auditRepository.count();
    const auditsDone = await this.auditRepository.count({ where: { status: 'COMPLETED' } });

    const totalObservations = await this.observationRepository.count();
    const openObservations = await this.observationRepository.count({ where: { status: 'OPEN' } });

    // Incident trends (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const incidentsLast30Days = await this.incidentRepository.count({
      where: { createdAt: Between(thirtyDaysAgo, new Date()) },
    });

    return {
      kpis: {
        incidents: {
          total: totalIncidents,
          open: openIncidents,
          closed: closedIncidents,
          last30Days: incidentsLast30Days,
        },
        capas: {
          total: totalCapas,
          open: openCapas,
          completed: completedCapas,
          openPercentage: totalCapas > 0 ? Math.round((openCapas / totalCapas) * 100) : 0,
        },
        trainings: {
          total: totalTrainings,
          completed: completedTrainings,
          compliance: totalTrainings > 0 ? Math.round((completedTrainings / totalTrainings) * 100) : 0,
        },
        audits: {
          total: totalAudits,
          completed: auditsDone,
        },
        observations: {
          total: totalObservations,
          open: openObservations,
        },
      },
      capaStatusData,
      timestamp: new Date(),
    };
  }

  async getIncidentStats(): Promise<any> {
    const byCategory = await this.incidentRepository
      .createQueryBuilder('incident')
      .select('incident.category', 'category')
      .addSelect('COUNT(*)', 'count')
      .groupBy('incident.category')
      .getRawMany();

    const bySeverity = await this.incidentRepository
      .createQueryBuilder('incident')
      .select('incident.severity', 'severity')
      .addSelect('COUNT(*)', 'count')
      .groupBy('incident.severity')
      .getRawMany();

    return { byCategory, bySeverity };
  }

  async getCAPAStats(): Promise<any> {
    const byStatus = await this.capaRepository
      .createQueryBuilder('capa')
      .select('capa.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('capa.status')
      .getRawMany();

    const overdueCapas = await this.capaRepository
      .createQueryBuilder('capa')
      .where('capa.dueDate < :now AND capa.status != :completed', { now: new Date(), completed: 'COMPLETED' })
      .getMany();

    return { byStatus, overdueCount: overdueCapas.length };
  }
}
