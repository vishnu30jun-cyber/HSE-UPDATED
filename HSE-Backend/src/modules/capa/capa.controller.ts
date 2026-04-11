import { Controller, Get, Post, Put, Body, Param, Query, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { CAPAService } from './capa.service';
import { CreateCAPADto, UpdateCAPADto } from './dto/capa.dto';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { RolesGuard } from '@common/guards/roles.guard';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('CAPA')
@Controller('capas')
@UseGuards(JwtAuthGuard)
export class CAPAController {
  constructor(private readonly capaService: CAPAService) {}

  @Post()
  @Roles('MANAGER', 'ADMIN')
  @UseGuards(RolesGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  async createCAPAManually(@Body() createCAPADto: CreateCAPADto) {
    return this.capaService.createCAPAManually(createCAPADto);
  }

  @Get()
  @ApiBearerAuth()
  async getAllCAPAs(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('status') status?: string,
    @Query('assignedToId') assignedToId?: string,
  ) {
    return this.capaService.getAllCAPAs(page, limit, { status, assignedToId });
  }

  @Get(':id')
  @ApiBearerAuth()
  async getCAPAById(@Param('id') id: string) {
    return this.capaService.getCAPAById(id);
  }

  @Put(':id/progress')
  @Roles('ADMIN', 'MANAGER', 'USER')
  @UseGuards(RolesGuard)
  @ApiBearerAuth()
  async updateCAPAProgress(@Param('id') id: string, @Body() updateCAPADto: UpdateCAPADto) {
    return this.capaService.updateCAPAProgress(id, updateCAPADto);
  }

  @Get('stats/open-count')
  @ApiBearerAuth()
  async getOpenCAPAsCount() {
    const count = await this.capaService.getOpenCAPAsCount();
    return { count };
  }

  @Get('stats/overdue')
  @Roles('MANAGER', 'ADMIN')
  @UseGuards(RolesGuard)
  @ApiBearerAuth()
  async getOverdueCAPAs() {
    return this.capaService.getOverdueCAPAs();
  }
}
