/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PostgresService } from 'src/shared/postgres.service';

describe('Chat (e2e)', () => {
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
      'TRUNCATE TABLE chat_sessions, chat_messages, chat_messages_actions RESTART IDENTITY CASCADE',
    );
  });

  afterEach(async () => {
    await app.close();
  });

  it('should be able to create a new chat session', async () => {
    const sut = await request(app.getHttpServer()).post('/chat');

    expect(sut.status).toBe(201);
    expect(sut.body).toHaveProperty('id');

    const sut2 = await request(app.getHttpServer()).get(`/chat/${sut.body.id}`);

    expect(sut2.status).toBe(200);
    expect(sut2.body.id).toBe(sut2.body.id);
    expect(sut2.body).toHaveProperty('created_at');
  });

  it('should be able to add new messages to the chat session', async () => {
    const sut = await request(app.getHttpServer()).post('/chat');

    expect(sut.status).toBe(201);
    expect(sut.body).toHaveProperty('id');

    const sessionId = sut.body.id as number;

    const sut2 = await request(app.getHttpServer())
      .get(`/chat/${sut.body.id}/messages`)
      .send({ content: 'Hello, world!' });

    expect(sut2.status).toBe(201);
    expect(sut2.status).toHaveProperty('id');
    expect(sut2.status).toHaveProperty('content', 'Hello, world!');

    const sut3 = await request(app.getHttpServer()).get(`/chat/${sessionId}`);
    expect(sut3.status).toBe(200);
    expect(sut3.body.messages).toBeDefined();
    expect(sut3.body.messages[0]).toHaveProperty('sender', 'user');
    expect(sut3.body.messages[0]).toHaveProperty('content', 'Hello, world!');
    expect(sut3.body.messages[1]).toHaveProperty('sender', 'assistant');
  });

  it('should be able to add new messages to the chat session with action', async () => {
    const sut = await request(app.getHttpServer()).post('/chat');
    expect(sut.status).toBe(201);
    expect(sut.body).toHaveProperty('id');

    const sessionId = sut.body.id as number;

    const sut2 = await request(app.getHttpServer())
      .post(`/chat/${sessionId}/messages`)
      .send({ content: 'Quero preparar um bolo de chocolate' });

    expect(sut2.status).toBe(201);
    expect(sut2.body).toHaveProperty('id');
    expect(sut2.body).toHaveProperty(
      'content',
      'Quero preparar um bolo de chocolate',
    );

    const sut3 = await request(app.getHttpServer()).get(`/chat/${sessionId}`);
    expect(sut3.status).toBe(200);
    expect(sut3.body.messages).toBeDefined();
    expect(sut3.body.messages[0]).toHaveProperty('sender', 'user');
    expect(sut3.body.messages[0]).toHaveProperty(
      'content',
      'Quero preparar um bolo de chocolate',
    );
    expect(sut3.body.messages[1]).toHaveProperty('sender', 'assistant');
    expect(sut3.body.messages[1]).toHaveProperty('action');

    const sut4 = await request(app.getHttpServer()).post(
      `/chat/${sessionId}/actions/${sut3.body.messages[1].action.id}/confirm`,
    );
    console.log(sut4.body);
    expect(sut4.status).toBe(201);

    const sut5 = await request(app.getHttpServer()).get(`/chat/${sessionId}`);
    expect(sut5.status).toBe(200);
    expect(sut5.body.messages).toHaveLength(3);
    expect(sut5.body.messages[2]).toHaveProperty('sender', 'assistant');
  }, 30_000);
});
