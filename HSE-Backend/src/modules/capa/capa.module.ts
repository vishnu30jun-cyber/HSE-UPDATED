import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CAPA } from './entities/capa.entity';
import { CAPAService } from './capa.service';
import { CAPAController } from './capa.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CAPA])],
  providers: [CAPAService],
  controllers: [CAPAController],
  exports: [CAPAService],
})
export class CAPAModule {}
