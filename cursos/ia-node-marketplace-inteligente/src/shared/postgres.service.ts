import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnApplicationShutdown,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import { Client } from 'pg';

@Injectable()
export class PostgresService
  implements OnApplicationBootstrap, OnApplicationShutdown
{
  client: Client;
  logger = new Logger(PostgresService.name);

  constructor(private readonly configService: ConfigService) {
    const databaseUrl = this.configService.get<string>('DATABASE_URL');

    this.client = new Client(
      databaseUrl
        ? {
            connectionString: databaseUrl,
          }
        : {
            user: this.configService.getOrThrow<string>('POSTGRES_USER'),
            host: this.configService.getOrThrow<string>('POSTGRES_HOST'),
            database: this.configService.getOrThrow<string>('POSTGRES_DB'),
            password:
              this.configService.getOrThrow<string>('POSTGRES_PASSWORD'),
            port: Number(
              this.configService.getOrThrow<string>('POSTGRES_PORT'),
            ),
          },
    );
  }

  onApplicationBootstrap() {
    return this.client
      .connect()
      .then(() => this.logger.log('Postgres connected successfully'))
      .catch((error) => this.logger.error('Postgres connection error', error));
  }

  onApplicationShutdown() {
    return this.client
      .end()
      .then(() => this.logger.log('Postgres disconnected successfully'))
      .catch((err) => this.logger.error('Postgres disconnection error', err));
  }
}
