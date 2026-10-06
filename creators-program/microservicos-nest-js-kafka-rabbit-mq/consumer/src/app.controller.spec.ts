import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('getStorage', () => {
    it('handles a storage event', () => {
      const log = jest
        .spyOn(console, 'log')
        .mockImplementation(() => undefined);
      const message = { id: 'file-1' };

      appController.getStorage(message);

      expect(log).toHaveBeenCalledWith('Message received', message);
      log.mockRestore();
    });
  });
});
