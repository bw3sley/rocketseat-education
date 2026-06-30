/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

describe('Catalog (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.enableShutdownHooks();

    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('should be able to get all products', async () => {
    const sut = await request(app.getHttpServer()).get('/catalog');

    expect(sut.status).toBe(200);
    expect(sut.body).toHaveLength(36);
    expect(sut.body[0].store).toHaveProperty('id');
  });

  it('should be able to get products using a specific search query', async () => {
    const sut = await request(app.getHttpServer())
      .get('/catalog')
      .query({ search: 'feijão' });

    expect(sut.status).toBe(200);
    expect(sut.body).toHaveLength(2);
  });
});
