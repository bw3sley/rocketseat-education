/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PostgresService } from 'src/shared/postgres.service';

describe('Cart (e2e)', () => {
  let app: INestApplication<App>;
  let postgresService: PostgresService;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.enableShutdownHooks();

    await app.init();

    postgresService = moduleFixture.get<PostgresService>(PostgresService);

    await postgresService.client.query(
      'TRUNCATE TABLE carts, cart_items RESTART IDENTITY CASCADE',
    );
  });

  afterEach(async () => {
    await app.close();
  });

  it('should be able to add a product to the cart', async () => {
    const sut = await request(app.getHttpServer()).post('/cart').send({
      productId: 1,
      quantity: 2,
    });

    expect(sut.status).toBe(201);
    expect(sut.body).toHaveProperty('id');

    const sut2 = await request(app.getHttpServer()).get('/cart');

    expect(sut2.status).toBe(200);
    expect(sut2.body.id).toBe(sut2.body.id);
    expect(sut2.body.items[0].id).toBe(1);
    expect(sut2.body.items[0].quantity).toBe(2);
  });

  it('should able to update the quantity of an existing product in the cart', async () => {
    const sut = await request(app.getHttpServer()).post('/cart').send({
      productId: 1,
      quantity: 2,
    });

    expect(sut.status).toBe(201);
    expect(sut.body).toHaveProperty('id');

    const sut2 = await request(app.getHttpServer()).get('/cart/');
    expect(sut2.status).toBe(200);
    expect(sut2.body.id).toBe(sut.body.id);
    expect(sut2.body.items[0].id).toBe(1);
    expect(sut2.body.items[0].quantity).toBe(2);
  });

  it('should add a product to an existing cart if the store is the same', async () => {
    const sut = await request(app.getHttpServer()).post('/cart').send({
      productId: 1,
      quantity: 2,
    });

    expect(sut.status).toBe(201);
    expect(sut.body).toHaveProperty('id');

    const sut2 = await request(app.getHttpServer()).post('/cart').send({
      productId: 2,
      quantity: 3,
    });
    expect(sut2.status).toBe(201);

    const sut3 = await request(app.getHttpServer()).post('/cart').send({
      productId: 2,
      quantity: 1,
    });
    expect(sut2.status).toBe(201);

    const sut4 = await request(app.getHttpServer()).get('/cart/');
    expect(sut4.status).toBe(200);
    expect(sut4.body.id).toBe(sut.body.id);
    expect(sut4.body.id).toBe(sut2.body.id);
    expect(sut4.body.id).toBe(sut3.body.id);
    expect(sut4.body.items.length).toBe(2);
    expect(sut4.body.items).toContainEqual(
      expect.objectContaining({ id: 1, quantity: 2 }),
    );
    expect(sut4.body.items).toContainEqual(
      expect.objectContaining({ id: 2, quantity: 4 }),
    );
  });

  it('should be able to remove a product from the cart if quantity is 0', async () => {
    const sut = await request(app.getHttpServer()).post('/cart').send({
      productId: 1,
      quantity: 2,
    });
    expect(sut.status).toBe(201);
    expect(sut.body).toHaveProperty('id');
    const sut2 = await request(app.getHttpServer()).delete(
      `/cart/${sut.body.id}/items/1`,
    );
    expect(sut2.status).toBe(200);

    const sut3 = await request(app.getHttpServer()).get('/cart/');
    expect(sut3.status).toBe(200);
    expect(sut3.body.id).toBe(sut.body.id);
    expect(sut3.body.items.length).toBe(0);
  });
});
