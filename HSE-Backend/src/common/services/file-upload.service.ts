import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import { extname } from 'path';
import { v4 as uuid } from 'uuid';

@Injectable()
export class FileUploadService {
  private uploadDir: string;
  private maxFileSize: number;

  constructor(private configService: ConfigService) {
    this.uploadDir = this.configService.get('UPLOAD_DIR') || './uploads';
    this.maxFileSize = this.configService.get('MAX_FILE_SIZE') || 10485760; // 10MB

    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  uploadFile(file: Express.Multer.File): { fileName: string; fileUrl: string } {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    // Validate file size
    if (file.size > this.maxFileSize) {
      throw new BadRequestException(`File size exceeds maximum allowed size of ${this.maxFileSize / 1024 / 1024}MB`);
    }

    // Generate unique filename
    const fileName = `${uuid()}${extname(file.originalname)}`;
    const filePath = path.join(this.uploadDir, fileName);

    // Save file
    try {
      fs.writeFileSync(filePath, file.buffer);
    } catch (error) {
      throw new BadRequestException('Error uploading file: ' + error.message);
    }

    return {
      fileName,
      fileUrl: `/uploads/${fileName}`,
    };
  }

  deleteFile(fileName: string): boolean {
    try {
      const filePath = path.join(this.uploadDir, fileName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        return true;
      }
      return false;
    } catch (error) {
      throw new BadRequestException('Error deleting file: ' + error.message);
    }
  }

  getFileUrl(fileName: string): string {
    return `/uploads/${fileName}`;
  }
}
