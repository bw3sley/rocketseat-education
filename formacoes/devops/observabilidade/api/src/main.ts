import { sdk } from './tracer';

sdk.start();

import { log } from './infra/logger';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app
    .listen(process.env.PORT ?? 3001)
    .then(() => {
      log.info('API is running on port 3001');
    })
    .catch((error) => {
      log.error('Error starting API', error);
    });
}

bootstrap();
