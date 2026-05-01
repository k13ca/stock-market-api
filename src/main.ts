import { NestFactory } from '@nestjs/core';
import { AppModule } from '@/app.module';
import { HttpExceptionFilter } from '@/shared/http/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new HttpExceptionFilter());

  const port = process.env.APP_PORT ?? process.env.PORT ?? 3000;
  await app.listen(port, '0.0.0.0');
}

void bootstrap();
