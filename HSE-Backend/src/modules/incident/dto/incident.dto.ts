import { IsString, IsDate, IsOptional, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateIncidentDto {
  @IsString()
  category: 'NEAR_MISS' | 'ACCIDENT' | 'HAZARD' | 'INJURY' | 'OTHER';

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  incidentType?: string;

  @IsOptional()
  @IsString()
  site?: string;

  @Type(() => Date)
  @IsDate()
  date: Date;

  @IsString()
  location: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsString()
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

  @IsOptional()
  @IsString()
  status?: 'OPEN' | 'INVESTIGATION' | 'CLOSED';

  @IsOptional()
  @IsString()
  reportedBy?: string;

  @IsOptional()
  @IsString()
  affectedPerson?: string;

  @IsOptional()
  @IsString()
  witnesses?: string;

  @IsOptional()
  @IsString()
  investigationNotes?: string;

  @IsOptional()
  @IsString()
  rootCause?: string;

  @IsOptional()
  @IsString()
  immediateAction?: string;

  @IsOptional()
  @IsString()
  correctiveAction?: string;

  @IsOptional()
  @IsString()
  assignedToId?: string;
}

export class UpdateIncidentDto {
  @IsOptional()
  @IsString()
  category?: 'NEAR_MISS' | 'ACCIDENT' | 'HAZARD' | 'INJURY' | 'OTHER';

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  incidentType?: string;

  @IsOptional()
  @IsString()
  site?: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  date?: Date;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  status?: 'OPEN' | 'INVESTIGATION' | 'CLOSED';

  @IsOptional()
  @IsString()
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

  @IsOptional()
  @IsString()
  reportedBy?: string;

  @IsOptional()
  @IsString()
  affectedPerson?: string;

  @IsOptional()
  @IsString()
  witnesses?: string;

  @IsOptional()
  @IsString()
  investigationNotes?: string;

  @IsOptional()
  @IsString()
  rootCause?: string;

  @IsOptional()
  @IsString()
  immediateAction?: string;

  @IsOptional()
  @IsString()
  correctiveAction?: string;

  @IsOptional()
  @IsString()
  assignedToId?: string;
}

export class IncidentResponseDto {
  id: string;
  incidentId: string;
  category: string;
  date: Date;
  location: string;
  description: string;
  status: string;
  severity?: string;
  title?: string;
  incidentType?: string;
  site?: string;
  reportedBy?: string;
  affectedPerson?: string;
  witnesses?: string;
  investigationNotes?: string;
  rootCause?: string;
  immediateAction?: string;
  correctiveAction?: string;
  assignedToId?: string;
  attachments?: any[];
  createdBy: any;
  createdAt: Date;
}
