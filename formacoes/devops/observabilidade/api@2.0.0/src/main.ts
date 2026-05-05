import { sdk } from './tracer';

sdk.start();

import { log } from './infra/logger';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app
    .listen(process.env.PORT ?? 3002)
    .then(() => {
      log.info('API 2.0.0 is running on port 3002');
    })
    .catch((error) => {
      log.error('Error starting API 2.0.0', error);
    });
}

bootstrap();
