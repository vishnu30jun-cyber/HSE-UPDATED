import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Observation } from './entities/observation.entity';
import { ObservationService } from './observation.service';
import { ObservationController } from './observation.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Observation])],
  providers: [ObservationService],
  controllers: [ObservationController],
  exports: [ObservationService],
})
export class ObservationModule {}
