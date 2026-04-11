import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import * as Joi from 'joi';

// Modules
import { UserModule } from '@modules/user/user.module';
import { AuthModule } from '@modules/auth/auth.module';
import { IncidentModule } from '@modules/incident/incident.module';
import { CAPAModule } from '@modules/capa/capa.module';
import { ObservationModule } from '@modules/observation/observation.module';
import { TrainingModule } from '@modules/training/training.module';
import { HIRAModule } from '@modules/hira/hira.module';
import { AuditModule } from '@modules/audit/audit.module';
import { DashboardModule } from '@modules/dashboard/dashboard.module';
import { FileUploadModule } from '@modules/file-upload/file-upload.module';

// Common
import { AllExceptionsFilter } from '@common/filters/all-exceptions.filter';
import { LoggingInterceptor } from '@common/interceptors/logging.interceptor';
import { databaseConfig } from '@config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: Joi.object({
        NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
        PORT: Joi.number().default(3001),
        DB_HOST: Joi.string().required(),
        DB_PORT: Joi.number().required(),
        DB_USERNAME: Joi.string().required(),
        DB_PASSWORD: Joi.string().required(),
        DB_DATABASE: Joi.string().required(),
        JWT_SECRET: Joi.string().required(),
        JWT_EXPIRATION: Joi.string().default('7d'),
        JWT_REFRESH_SECRET: Joi.string().required(),
        JWT_REFRESH_EXPIRATION: Joi.string().default('30d'),
        UPLOAD_DIR: Joi.string().default('./uploads'),
        MAX_FILE_SIZE: Joi.number().default(10485760),
      }),
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: databaseConfig,
      inject: [ConfigService],
    }),
    UserModule,
    AuthModule,
    IncidentModule,
    CAPAModule,
    ObservationModule,
    TrainingModule,
    HIRAModule,
    AuditModule,
    DashboardModule,
    FileUploadModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}
