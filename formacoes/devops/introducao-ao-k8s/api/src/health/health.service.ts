import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  getHealthz(): string {
    return 'OK!';
  }

  getReadyz(): string {
    return 'OK!';
  }
}
