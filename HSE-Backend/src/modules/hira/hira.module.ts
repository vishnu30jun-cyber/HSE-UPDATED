import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RiskAssessment, HIRAHazard } from './entities/hira.entity';
import { HIRAService } from './hira.service';
import { HIRAController } from './hira.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RiskAssessment, HIRAHazard])],
  providers: [HIRAService],
  controllers: [HIRAController],
  exports: [HIRAService],
})
export class HIRAModule {}
