import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, HttpCode, HttpStatus, Request } from '@nestjs/common';
import { TrainingService } from './training.service';
import { CreateTrainingDto, UpdateTrainingDto, TrainingAttendanceDto } from './dto/training.dto';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { RolesGuard } from '@common/guards/roles.guard';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Training')
@Controller(['trainings', 'training'])
@UseGuards(JwtAuthGuard)
export class TrainingController {
  constructor(private readonly trainingService: TrainingService) {}

  @Post()
  @Roles('MANAGER', 'ADMIN')
  @UseGuards(RolesGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  async createTraining(@Body() createTrainingDto: CreateTrainingDto, @Request() req) {
    return this.trainingService.createTraining(createTrainingDto, req.user.id);
  }

  @Get()
  @ApiBearerAuth()
  async getAllTrainings(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('status') status?: string,
    @Query('category') category?: string,
  ) {
    return this.trainingService.getAllTrainings(page, limit, { status, category });
  }

  @Get(':id')
  @ApiBearerAuth()
  async getTrainingById(@Param('id') id: string) {
    return this.trainingService.getTrainingById(id);
  }

  @Put(':id')
  @ApiBearerAuth()
  async updateTraining(@Param('id') id: string, @Body() updateTrainingDto: UpdateTrainingDto) {
    return this.trainingService.updateTraining(id, updateTrainingDto);
  }

  @Post(':id/attendance')
  @ApiBearerAuth()
  async recordAttendance(@Body() attendanceDto: TrainingAttendanceDto) {
    return this.trainingService.recordAttendance(attendanceDto);
  }

  @Get('stats/compliance/:userId')
  @ApiBearerAuth()
  async getTrainingCompliance(@Param('userId') userId: string) {
    return this.trainingService.getTrainingCompliance(userId);
  }

  @Get('stats/expiring')
  @Roles('MANAGER', 'ADMIN')
  @UseGuards(RolesGuard)
  @ApiBearerAuth()
  async getExpiringTrainings() {
    return this.trainingService.getExpiringTrainings();
  }

  @Delete(':id')
  @ApiBearerAuth()
  async deleteTraining(@Param('id') id: string) {
    return this.trainingService.deleteTraining(id);
  }

  @Get(':id/participants')
  @ApiBearerAuth()
  async getTrainingParticipants(@Param('id') id: string) {
    return this.trainingService.getTrainingParticipants(id);
  }
}
