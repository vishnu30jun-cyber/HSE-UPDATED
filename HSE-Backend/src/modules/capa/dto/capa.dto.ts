import { IsString, IsDate, IsOptional, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCAPADto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsString()
  incidentId?: string;

  @IsString()
  assignedToId: string;

  @Type(() => Date)
  @IsDate()
  dueDate: Date;
}

export class UpdateCAPADto {
  @IsOptional()
  @IsString()
  status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CLOSED';

  @IsOptional()
  @IsNumber()
  progressPercentage?: number;

  @IsOptional()
  @IsString()
  actionTaken?: string;

  @IsOptional()
  @IsString()
  remarks?: string;
}
