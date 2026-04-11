import { IsString, IsDate, IsOptional, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateIncidentDto {
  @IsString()
  category: 'NEAR_MISS' | 'ACCIDENT' | 'HAZARD' | 'INJURY' | 'OTHER';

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
}

export class UpdateIncidentDto {
  @IsOptional()
  @IsString()
  status?: 'OPEN' | 'INVESTIGATION' | 'CLOSED';

  @IsOptional()
  @IsString()
  investigationNotes?: string;

  @IsOptional()
  @IsString()
  rootCause?: string;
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
  createdBy: any;
  createdAt: Date;
}
