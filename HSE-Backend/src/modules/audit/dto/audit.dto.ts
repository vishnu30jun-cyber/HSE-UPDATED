import { IsString, IsArray, IsOptional, IsDateString, IsEnum } from 'class-validator';

export class CreateAuditDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(['INTERNAL', 'EXTERNAL', 'COMPLIANCE', 'SAFETY'])
  type: 'INTERNAL' | 'EXTERNAL' | 'COMPLIANCE' | 'SAFETY';

  @IsDateString()
  scheduledDate: Date;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  department?: string;

  @IsArray()
  checklistItems: Array<{
    checklistItem: string;
  }>;
}

export class UpdateAuditDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(['INTERNAL', 'EXTERNAL', 'COMPLIANCE', 'SAFETY'])
  type?: 'INTERNAL' | 'EXTERNAL' | 'COMPLIANCE' | 'SAFETY';

  @IsOptional()
  @IsDateString()
  scheduledDate?: Date;

  @IsOptional()
  @IsDateString()
  completedDate?: Date;

  @IsOptional()
  @IsEnum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'])
  status?: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  department?: string;

  @IsOptional()
  @IsString()
  findings?: string;

  @IsOptional()
  @IsString()
  recommendations?: string;
}

export class RecordAuditFindingDto {
  @IsString()
  auditId: string;

  @IsString()
  auditItemId: string;

  @IsEnum(['CONFORMANCE', 'NON_CONFORMANCE', 'OBSERVATION', 'NOT_APPLICABLE'])
  finding: 'CONFORMANCE' | 'NON_CONFORMANCE' | 'OBSERVATION' | 'NOT_APPLICABLE';

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsString()
  evidence?: string;
}

export class CreateNCDto {
  @IsString()
  auditId: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsEnum(['MINOR', 'MAJOR'])
  severity: 'MINOR' | 'MAJOR';

  @IsOptional()
  @IsString()
  assignedToId?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: Date;

  @IsOptional()
  @IsString()
  correctiveAction?: string;

  @IsOptional()
  @IsString()
  preventiveAction?: string;
}
