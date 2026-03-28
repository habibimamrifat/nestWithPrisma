import * as dotenv from 'dotenv';

dotenv.config({
  path: `.env.${process.env.NODE_ENV || 'development'}`,
  override: true,
});

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// ✅ import i18n service (we'll use it later)
import { I18nService } from 'nestjs-i18n';
import { I18nInterceptor } from './interceptor/i18n.interceptor';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  console.log('NODE_ENV:', process.env.NODE_ENV);
  console.log('DATABASE_URL:', process.env.DATABASE_URL);

  const app = await NestFactory.create(AppModule);

  //use global validation pipe-------------------------------

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ✅ get i18n service (for next steps like interceptor)---------------
  const i18n = app.get<I18nService<Record<string, unknown>>>(I18nService);
  // ✅ register interceptor globally
  app.useGlobalInterceptors(new I18nInterceptor(i18n));
  // ✅ get i18n service (for next steps like interceptor)---------------

  // 🔹 Swagger config-----------------------------------------
  const config = new DocumentBuilder()
    .setTitle('My API')
    .setDescription('API documentation')
    .setVersion('1.0')
    .addServer('http://localhost:3000/')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
      'access-token', // 👈 important name
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  //swagger config stops here ----------------------------------

  await app.listen(process.env.PORT ?? 3000);

  console.log(`server is running on port ${process.env.PORT ?? 3000}`);
  console.log(`server is running on port ${process.env.hi}`);
}
bootstrap();
