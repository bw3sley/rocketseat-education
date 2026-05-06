import { Controller, Get } from '@nestjs/common';

import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    console.log(`ConfigMap: ${process.env.APP}`);
    console.log(`Secret: ${process.env.API_KEY}`);

    return this.appService.getHello();
  }

  @Get()
  getK8s(): string {
    return this.appService.getHello();
  }
}
