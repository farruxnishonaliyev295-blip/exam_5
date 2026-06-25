import { NestFactory } from '@nestjs/core';
import { RequestMethod, ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { join } from 'path';
import { AppModule } from './app.module';
import { ResponseTransformInterceptor } from './common/interceptors/response-transform.interceptor';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useStaticAssets(join(process.cwd(), 'public'));
  app.setBaseViewsDir(join(process.cwd(), 'views'));
  app.setViewEngine('hbs');

  app.setGlobalPrefix('api', {
    exclude: [
      { path: '', method: RequestMethod.GET },
      { path: '/', method: RequestMethod.GET },
      { path: 'pages/books', method: RequestMethod.GET },
      { path: 'pages/books.html', method: RequestMethod.GET },
      { path: 'pages/my-books', method: RequestMethod.GET },
      { path: 'pages/my-books.html', method: RequestMethod.GET },
      { path: 'pages/profile', method: RequestMethod.GET },
      { path: 'pages/profile.html', method: RequestMethod.GET },
      { path: 'pages/login', method: RequestMethod.GET },
      { path: 'pages/login.html', method: RequestMethod.GET },
      { path: 'pages/register', method: RequestMethod.GET },
      { path: 'pages/register.html', method: RequestMethod.GET },
      { path: 'pages/activate', method: RequestMethod.GET },
      { path: 'pages/activate.html', method: RequestMethod.GET },
      { path: 'pages/admin/books', method: RequestMethod.GET },
      { path: 'pages/admin/books.html', method: RequestMethod.GET },
      { path: 'pages/admin/users', method: RequestMethod.GET },
      { path: 'pages/admin/users.html', method: RequestMethod.GET },
      { path: 'pages/admin/borrows', method: RequestMethod.GET },
      { path: 'pages/admin/borrows.html', method: RequestMethod.GET },
    ],
  });
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalInterceptors(new ResponseTransformInterceptor());
  app.useGlobalFilters(new GlobalExceptionFilter());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Smart Library API')
    .setDescription('REST API for Smart Library Management System')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT || 3000);
}

bootstrap();
