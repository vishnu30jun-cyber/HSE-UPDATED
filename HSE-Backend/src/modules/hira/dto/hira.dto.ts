import { IsString, IsOptional, IsArray, IsNumber } from 'class-validator';

export class CreateHIRADto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  department: string;

  @IsArray()
  hazards: Array<{
    hazard: string;
    potentialEffect: string;
    existingControls: string;
    likelihood: number;
    severity: number;
  }>;
}

export class UpdateHIRADto {
  @IsOptional()
  @IsString()
  status?: 'DRAFT' | 'IN_PROGRESS' | 'APPROVED' | 'CLOSED';

  @IsOptional()
  @IsString()
  reviewDate?: Date;

  @IsOptional()
  approvedById?: string;
}
