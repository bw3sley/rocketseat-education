import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientKafkaProxy } from '@nestjs/microservices';
import { of } from 'rxjs';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('publishes a storage event', () => {
      const event = of(undefined);
      const emit = jest.fn().mockReturnValue(event);
      appController.client = { emit } as unknown as ClientKafkaProxy;

      expect(appController.sendToStorage()).toBe(event);
      expect(emit).toHaveBeenCalledWith('storage-ec', {
        message: 'Remove pizza from storage',
      });
    });
  });
});
