/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Controller, Get } from '@nestjs/common';
import { Client, Transport, type ClientRMQ } from '@nestjs/microservices';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Client({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: 'storage-ec',
      queueOptions: {
        durable: false,
      },
    },
  })
  client: ClientRMQ;

  @Get()
  sendToStorage() {
    return this.client.emit('storage-ec', {
      message: 'Remove chicken from storage',
    });
  }
}
