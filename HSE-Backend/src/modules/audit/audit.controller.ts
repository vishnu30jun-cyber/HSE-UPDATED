import { Controller, Get, Post, Put, Body, Param, Query, UseGuards, HttpCode, HttpStatus, Request } from '@nestjs/common';
import { AuditService } from './audit.service';
import { CreateAuditDto, UpdateAuditDto, RecordAuditFindingDto, CreateNCDto } from './dto/audit.dto';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { RolesGuard } from '@common/guards/roles.guard';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Audit')
@Controller('audits')
@UseGuards(JwtAuthGuard)
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Post()
  @Roles('MANAGER', 'ADMIN')
  @UseGuards(RolesGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  async createAudit(@Body() createAuditDto: CreateAuditDto, @Request() req) {
    return this.auditService.createAudit(createAuditDto, req.user.id);
  }

  @Get()
  @ApiBearerAuth()
  async getAllAudits(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('status') status?: string,
    @Query('department') department?: string,
  ) {
    return this.auditService.getAllAudits(page, limit, { status, department });
  }

  @Get(':id')
  @ApiBearerAuth()
  async getAuditById(@Param('id') id: string) {
    return this.auditService.getAuditById(id);
  }

  @Put(':id')
  @Roles('MANAGER', 'ADMIN')
  @UseGuards(RolesGuard)
  @ApiBearerAuth()
  async updateAudit(@Param('id') id: string, @Body() updateAuditDto: UpdateAuditDto) {
    return this.auditService.updateAudit(id, updateAuditDto);
  }

  @Post(':id/findings')
  @ApiBearerAuth()
  async recordFinding(@Body() recordFindingDto: RecordAuditFindingDto) {
    return this.auditService.recordFinding(recordFindingDto);
  }

  @Post(':id/non-conformances')
  @ApiBearerAuth()
  async createNonConformance(@Param('id') id: string, @Body() createNCDto: CreateNCDto) {
    return this.auditService.createNonConformance({ ...createNCDto, auditId: id });
  }

  @Get(':id/non-conformances')
  @ApiBearerAuth()
  async getNonConformances(@Param('id') id: string) {
    return this.auditService.getNonConformances(id);
  }
}
