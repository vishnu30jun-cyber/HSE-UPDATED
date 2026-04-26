import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, UseInterceptors, UploadedFiles, Request, HttpStatus, HttpCode } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { IncidentService } from './incident.service';
import { CreateIncidentDto, UpdateIncidentDto } from './dto/incident.dto';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { RolesGuard } from '@common/guards/roles.guard';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { multerOptions } from '@common/utils/multer.config';

@ApiTags('Incidents')
@Controller('incidents')
@UseGuards(JwtAuthGuard)
export class IncidentController {
  constructor(private readonly incidentService: IncidentService) {}

  @Post()
  @UseInterceptors(FilesInterceptor('files', 5, multerOptions))
  @ApiOperation({ summary: 'Create a new incident' })
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  async createIncident(
    @Body() createIncidentDto: CreateIncidentDto,
    @Request() req,
    @UploadedFiles() files?: Express.Multer.File[],
  ) {
    return this.incidentService.createIncident(createIncidentDto, req.user.id, files);
  }

  @Get()
  @ApiOperation({ summary: 'Get all incidents with pagination' })
  @ApiBearerAuth()
  async getAllIncidents(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('status') status?: string,
    @Query('category') category?: string,
    @Query('location') location?: string,
    @Query('severity') severity?: string,
    @Query('search') search?: string,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string,
  ) {
    const filters = { status, category, location, severity, search, dateFrom, dateTo };
    return this.incidentService.getAllIncidents(page, limit, filters);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get incident by ID' })
  @ApiBearerAuth()
  async getIncidentById(@Param('id') id: string) {
    return this.incidentService.getIncidentById(id);
  }

  @Put(':id')
  @Roles('MANAGER', 'ADMIN')
  @UseGuards(RolesGuard)
  @UseInterceptors(FilesInterceptor('files', 5, multerOptions))
  @ApiOperation({ summary: 'Update incident' })
  @ApiBearerAuth()
  async updateIncident(
    @Param('id') id: string,
    @Body() updateIncidentDto: UpdateIncidentDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ) {
    return this.incidentService.updateIncident(id, updateIncidentDto, files);
  }

  @Delete(':id')
  @Roles('ADMIN', 'MANAGER')
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Delete incident' })
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  async deleteIncident(@Param('id') id: string) {
    await this.incidentService.deleteIncident(id);
    return { message: 'Incident deleted successfully' };
  }
}
