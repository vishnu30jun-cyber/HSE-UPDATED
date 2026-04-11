import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Training, TrainingAttendance } from './entities/training.entity';
import { Repository } from 'typeorm';
import { CreateTrainingDto, UpdateTrainingDto, TrainingAttendanceDto } from './dto/training.dto';
import { v4 as uuid } from 'uuid';

@Injectable()
export class TrainingService {
  constructor(
    @InjectRepository(Training)
    private trainingRepository: Repository<Training>,
    @InjectRepository(TrainingAttendance)
    private attendanceRepository: Repository<TrainingAttendance>,
  ) {}

  async createTraining(createTrainingDto: CreateTrainingDto, userId: string): Promise<any> {
    const training = this.trainingRepository.create({
      id: uuid(),
      ...createTrainingDto,
      createdById: userId,
      status: 'SCHEDULED',
    });
    return this.trainingRepository.save(training);
  }

  async getTrainingById(id: string): Promise<any> {
    const training = await this.trainingRepository.findOne({ where: { id }, relations: ['createdBy'] });
    if (!training) throw new NotFoundException('Training not found');
    return training;
  }

  async getAllTrainings(page: number, limit: number, filters?: any): Promise<any> {
    let query = this.trainingRepository.createQueryBuilder('training');

    if (filters?.status) query = query.andWhere('training.status = :status', { status: filters.status });
    if (filters?.category) query = query.andWhere('training.category = :category', { category: filters.category });

    const skip = (page - 1) * limit;
    const [data, total] = await query.skip(skip).take(limit).orderBy('training.startDate', 'DESC').getManyAndCount();

    return { data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
  }

  async updateTraining(id: string, updateTrainingDto: UpdateTrainingDto): Promise<any> {
    const training = await this.getTrainingById(id);
    Object.assign(training, updateTrainingDto);
    return this.trainingRepository.save(training);
  }

  async recordAttendance(attendanceDto: TrainingAttendanceDto): Promise<any> {
    const existing = await this.attendanceRepository.findOne({
      where: { trainingId: attendanceDto.trainingId, userId: attendanceDto.userId },
    });

    if (existing) {
      Object.assign(existing, attendanceDto);
      return this.attendanceRepository.save(existing);
    }

    const attendance = this.attendanceRepository.create({
      id: uuid(),
      ...attendanceDto,
    });

    return this.attendanceRepository.save(attendance);
  }

  async getTrainingCompliance(userId: string): Promise<any> {
    const trainings = await this.trainingRepository.count({ where: { createdById: userId } });
    const completedTrainings = await this.attendanceRepository.count({
      where: { userId, attended: true },
    });

    return {
      totalTrainings: trainings,
      completedTrainings,
      compliancePercentage: trainings > 0 ? Math.round((completedTrainings / trainings) * 100) : 0,
    };
  }

  async getExpiringTrainings(): Promise<any[]> {
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);

    return this.trainingRepository
      .createQueryBuilder('training')
      .where('training.expiryDate BETWEEN :now AND :future', {
        now: new Date(),
        future: thirtyDaysFromNow,
      })
      .getMany();
  }
}
