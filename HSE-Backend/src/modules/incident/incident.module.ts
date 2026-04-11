import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Incident } from './entities/incident.entity';
import { IncidentService } from './incident.service';
import { IncidentController } from './incident.controller';
import { IncidentRepository } from './repositories/incident.repository';
import { FileAttachment } from '@modules/file-upload/entities/file-attachment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Incident, FileAttachment])],
  providers: [IncidentService, IncidentRepository],
  controllers: [IncidentController],
  exports: [IncidentService],
})
export class IncidentModule {}
