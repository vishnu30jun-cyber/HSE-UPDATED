import { IsString, IsOptional } from 'class-validator';

export class CreateObservationDto {
  @IsString()
  type: 'UA' | 'UC' | 'SA';

  @IsString()
  description: string;

  @IsString()
  location: string;

  @IsOptional()
  @IsString()
  severity?: 'LOW' | 'MEDIUM' | 'HIGH';
}

export class UpdateObservationDto {
  @IsOptional()
  @IsString()
  status?: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';

  @IsOptional()
  @IsString()
  remarks?: string;

  @IsOptional()
  @IsString()
  assignedCapaId?: string;
}
