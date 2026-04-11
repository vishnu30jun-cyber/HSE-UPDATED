import { Controller, Post, Get, Param, UseGuards, UseInterceptors, UploadedFile, ParseFilePipe, MaxFileSizeValidator, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileUploadService } from '@common/services/file-upload.service';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { multerOptions } from '@common/utils/multer.config';

@ApiTags('File Upload')
@Controller('files')
@UseGuards(JwtAuthGuard)
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', multerOptions))
  @ApiBearerAuth()
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    const { fileName, fileUrl } = this.fileUploadService.uploadFile(file);

    return {
      success: true,
      data: {
        fileName,
        fileUrl,
        originalName: file.originalname,
        size: file.size,
        mimeType: file.mimetype,
      },
    };
  }

  @Get('download/:fileName')
  async downloadFile(@Param('fileName') fileName: string) {
    const fileUrl = this.fileUploadService.getFileUrl(fileName);
    return { fileUrl };
  }
}
