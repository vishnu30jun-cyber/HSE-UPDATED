import { IsString, IsDate, IsOptional, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTrainingDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @Type(() => Date)
  @IsDate()
  startDate: Date;

  @Type(() => Date)
  @IsDate()
  endDate: Date;

  @IsString()
  location: string;

  @IsOptional()
  @IsString()
  trainer?: string;

  @IsOptional()
  @IsNumber()
  duration?: number;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  expiryDate?: Date;
}

export class UpdateTrainingDto {
  @IsOptional()
  @IsString()
  status?: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

  @IsOptional()
  @IsString()
  location?: string;
}

export class TrainingAttendanceDto {
  @IsString()
  trainingId: string;

  @IsString()
  userId: string;

  @IsOptional()
  attended?: boolean;

  @IsOptional()
  @IsNumber()
  score?: number;
}
