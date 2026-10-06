import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { AppController } from './../src/app.controller';
import { of } from 'rxjs';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let emit: jest.SpyInstance;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    const controller = moduleFixture.get(AppController);
    jest.spyOn(controller, 'onModuleInit').mockResolvedValue(undefined);

    app = moduleFixture.createNestApplication();
    await app.init();
    emit = jest.spyOn(controller.client, 'emit').mockReturnValue(of(undefined));
  });

  afterEach(async () => {
    await app.close();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .then(() => {
        expect(emit).toHaveBeenCalledWith('storage-ec', {
          message: 'Remove pizza from storage',
        });
      });
  });
});
