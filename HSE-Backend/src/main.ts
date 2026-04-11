import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { DataSource } from 'typeorm';
// import * as cors from 'cors';
import * as express from 'express';
import * as path from 'path';
import { AppModule } from './app.module';
import { seedAdmin } from './seed/admin.seed';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const port = parseInt(process.env.PORT) || 3001;
  const nodeEnv = process.env.NODE_ENV || 'development';

  // Seed admin user
  const dataSource = app.get(DataSource);
  await seedAdmin(dataSource);

  // CORS configuration
//   app.use(
//     cors({
//       origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173', 'http://localhost:3000'],
//       credentials: true,
//     }),
//   );
app.enableCors();
  // Serve static files
  app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Graceful shutdown
  process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    app.close();
  });

  const preferredPort = parseInt(process.env.PORT) || 3001;
  const fallbackPort = preferredPort === 3001 ? 3002 : preferredPort + 1;

  const listenOnPort = async (portToTry: number): Promise<number> => {
    try {
      await app.listen(portToTry);
      return portToTry;
    } catch (error: any) {
      if (error?.code === 'EADDRINUSE' && portToTry === preferredPort) {
        console.warn(`Port ${portToTry} is in use, trying ${fallbackPort} instead.`);
        await app.listen(fallbackPort);
        return fallbackPort;
      }
      throw error;
    }
  };

  const activePort = await listenOnPort(preferredPort);

  const config = new DocumentBuilder()
    .setTitle('HSE Management System API')
    .setDescription('Enterprise-grade Health, Safety & Environment Management System')
    .setVersion('1.0.0')
    .addBearerAuth()
    .addServer(`http://localhost:${activePort}`, 'Local development')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  console.log(`Server running on http://localhost:${activePort}`);
  console.log(`API documentation available at http://localhost:${activePort}/api/docs`);
  console.log(`Environment: ${nodeEnv}`);
}

bootstrap().catch(err => {
  console.error('Failed to start application:', err);
  process.exit(1);
});
