import { Controller, Get } from '@nestjs/common';

import { HealthService } from './health.service';

@Controller()
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('/healthz')
  getHealthz(): string {
    return this.healthService.getHealthz();
  }

  @Get('/readyz')
  getReadyz(): string {
    return this.healthService.getReadyz();
  }
}
