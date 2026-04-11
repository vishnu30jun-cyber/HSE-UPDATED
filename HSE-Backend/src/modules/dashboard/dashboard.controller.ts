import { Controller, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Dashboard')
@Controller('dashboard')
@UseGuards(JwtAuthGuard)
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('kpis')
  @ApiBearerAuth()
  async getKPIs() {
    return this.dashboardService.getDashboardKPIs();
  }

  @Get('incident-stats')
  @ApiBearerAuth()
  async getIncidentStats() {
    return this.dashboardService.getIncidentStats();
  }

  @Get('capa-stats')
  @ApiBearerAuth()
  async getCAPAStats() {
    return this.dashboardService.getCAPAStats();
  }
}
