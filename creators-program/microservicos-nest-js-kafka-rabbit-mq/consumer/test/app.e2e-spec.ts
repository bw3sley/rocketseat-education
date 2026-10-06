import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from './../src/app.module';
import { AppController } from './../src/app.controller';

describe('AppModule (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('registers the storage Kafka event handler', () => {
    const controller = app.get(AppController);
    const handler = Reflect.get(controller, 'getStorage') as object;
    const patterns: unknown = Reflect.getMetadata(
      'microservices:pattern',
      handler,
    );

    expect(patterns).toEqual(['storage-ec']);
  });
});
