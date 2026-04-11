import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Incident } from './entities/incident.entity';
import { IncidentRepository } from './repositories/incident.repository';
import { CreateIncidentDto, UpdateIncidentDto, IncidentResponseDto } from './dto/incident.dto';
import { v4 as uuid } from 'uuid';
import moment from 'moment';
import { FileAttachment } from '@modules/file-upload/entities/file-attachment.entity';

@Injectable()
export class IncidentService {
  constructor(
    @Inject(IncidentRepository)
    private incidentRepository: IncidentRepository,
    @InjectRepository(FileAttachment)
    private fileAttachmentRepository: any,
  ) {}

  async createIncident(createIncidentDto: CreateIncidentDto, userId: string, files?: Express.Multer.File[]): Promise<IncidentResponseDto> {
    const incidentId = `INC-${moment().format('YYYYMMDD')}-${uuid().substring(0, 8).toUpperCase()}`;

    const incident = this.incidentRepository.create({
      id: uuid(),
      incidentId,
      ...createIncidentDto,
      createdById: userId,
    });

    const savedIncident = await this.incidentRepository.save(incident);

    // Handle file uploads if any
    if (files && files.length > 0) {
      for (const file of files) {
        const fileAttachment = this.fileAttachmentRepository.create({
          id: uuid(),
          originalName: file.originalname,
          fileName: file.filename,
          fileUrl: `/uploads/${file.filename}`,
          mimeType: file.mimetype,
          size: file.size,
          incidentId: savedIncident.id,
        });
        await this.fileAttachmentRepository.save(fileAttachment);
      }
    }

    return this.mapToResponseDto(savedIncident);
  }

  async getIncidentById(id: string): Promise<IncidentResponseDto> {
    const incident = await this.incidentRepository.findOne({ 
      where: { id },
      relations: ['createdBy', 'attachments'],
    });
    if (!incident) {
      throw new NotFoundException('Incident not found');
    }
    return this.mapToResponseDto(incident);
  }

  async getAllIncidents(page: number, limit: number, filters?: any) {
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;

    const [data, total] = await this.incidentRepository.findAndCount({
      skip: (pageNum - 1) * limitNum,
      take: limitNum,
      order: { createdAt: 'DESC' }
    });

    return {
      data: data.map(incident => this.mapToResponseDto(incident)),
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    };
  }

  async updateIncident(id: string, updateIncidentDto: UpdateIncidentDto): Promise<IncidentResponseDto> {
    const incident = await this.incidentRepository.findOne({ where: { id }, relations: ['createdBy'] });
    if (!incident) {
      throw new NotFoundException('Incident not found');
    }

    Object.assign(incident, updateIncidentDto);
    const updatedIncident = await this.incidentRepository.save(incident);

    return this.mapToResponseDto(updatedIncident);
  }

  async deleteIncident(id: string): Promise<void> {
    const incident = await this.incidentRepository.findOne({ where: { id } });
    if (!incident) {
      throw new NotFoundException('Incident not found');
    }
    await this.incidentRepository.remove(incident);
  }

  async getIncidentsOpenCount(): Promise<number> {
    return this.incidentRepository.count({ where: { status: 'OPEN' } });
  }

  private mapToResponseDto(incident: Incident): IncidentResponseDto {
    return {
      id: incident.id,
      incidentId: incident.incidentId,
      category: incident.category,
      date: incident.date,
      location: incident.location,
      description: incident.description,
      status: incident.status,
      severity: incident.severity,
      createdBy: incident.createdBy,
      createdAt: incident.createdAt,
    };
  }
}
