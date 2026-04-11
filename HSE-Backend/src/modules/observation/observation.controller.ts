import { Controller, Get, Post, Put, Body, Param, Query, UseGuards, HttpCode, HttpStatus, Request } from '@nestjs/common';
import { ObservationService } from './observation.service';
import { CreateObservationDto, UpdateObservationDto } from './dto/observation.dto';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Observations')
@Controller('observations')
@UseGuards(JwtAuthGuard)
export class ObservationController {
  constructor(private readonly observationService: ObservationService) {}

  @Post()
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  async createObservation(@Body() createObservationDto: CreateObservationDto, @Request() req) {
    return this.observationService.createObservation(createObservationDto, req.user.id);
  }

  @Get()
  @ApiBearerAuth()
  async getAllObservations(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('type') type?: string,
    @Query('status') status?: string,
  ) {
    return this.observationService.getAllObservations(page, limit, { type, status });
  }

  @Get(':id')
  @ApiBearerAuth()
  async getObservationById(@Param('id') id: string) {
    return this.observationService.getObservationById(id);
  }

  @Put(':id')
  @ApiBearerAuth()
  async updateObservation(@Param('id') id: string, @Body() updateObservationDto: UpdateObservationDto) {
    return this.observationService.updateObservation(id, updateObservationDto);
  }
}
