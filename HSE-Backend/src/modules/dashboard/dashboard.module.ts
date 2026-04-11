import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Incident } from '@modules/incident/entities/incident.entity';
import { CAPA } from '@modules/capa/entities/capa.entity';
import { Training } from '@modules/training/entities/training.entity';
import { Audit } from '@modules/audit/entities/audit.entity';
import { Observation } from '@modules/observation/entities/observation.entity';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Incident, CAPA, Training, Audit, Observation])],
  providers: [DashboardService],
  controllers: [DashboardController],
})
export class DashboardModule {}
