import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileAttachment } from './entities/file-attachment.entity';
import { FileUploadController } from './file-upload.controller';
import { FileUploadService } from '@common/services/file-upload.service';

@Module({
  imports: [TypeOrmModule.forFeature([FileAttachment])],
  controllers: [FileUploadController],
  providers: [FileUploadService],
  exports: [FileUploadService],
})
export class FileUploadModule {}
