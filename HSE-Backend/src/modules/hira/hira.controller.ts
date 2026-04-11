import { Controller, Get, Post, Put, Body, Param, Query, UseGuards, HttpCode, HttpStatus, Request } from '@nestjs/common';
import { HIRAService } from './hira.service';
import { CreateHIRADto, UpdateHIRADto } from './dto/hira.dto';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { RolesGuard } from '@common/guards/roles.guard';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('HIRA')
@Controller('hiras')
@UseGuards(JwtAuthGuard)
export class HIRAController {
  constructor(private readonly hiraService: HIRAService) {}

  @Post()
  @Roles('MANAGER', 'ADMIN')
  @UseGuards(RolesGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  async createHIRA(@Body() createHIRADto: CreateHIRADto, @Request() req) {
    return this.hiraService.createHIRA(createHIRADto, req.user.id);
  }

  @Get()
  @ApiBearerAuth()
  async getAllHIRAs(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('status') status?: string,
    @Query('department') department?: string,
  ) {
    return this.hiraService.getAllHIRAs(page, limit, { status, department });
  }

  @Get(':id')
  @ApiBearerAuth()
  async getHIRAById(@Param('id') id: string) {
    return this.hiraService.getHIRAById(id);
  }

  @Put(':id')
  @Roles('MANAGER', 'ADMIN')
  @UseGuards(RolesGuard)
  @ApiBearerAuth()
  async updateHIRA(@Param('id') id: string, @Body() updateHIRADto: UpdateHIRADto) {
    return this.hiraService.updateHIRA(id, updateHIRADto);
  }
}
