import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ScheduleModule } from '@nestjs/schedule';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PetsModule } from './pets/pets.module';
import { FilesModule } from './files/files.module';
import { HealthModule } from './health/health.module';
import { SmartFeedingModule } from './smart-feeding/smart-feeding.module';
import { AiSymptomModule } from './ai-symptom/ai-symptom.module';
import { HardwareModule } from './hardware/hardware.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { validateEnv } from './config/env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    ScheduleModule.forRoot(),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),
    PrismaModule,
    UsersModule,
    AuthModule,
    PetsModule,
    FilesModule,
    HealthModule,
    SmartFeedingModule,
    AiSymptomModule,
    HardwareModule,
    AnalyticsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
