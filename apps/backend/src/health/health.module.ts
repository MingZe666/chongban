import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { HealthController } from './health.controller';
import { HealthReminderService } from './health-reminder.service';
import { NotificationsService } from './notifications.service';
import { HealthService } from './health.service';

@Module({
  imports: [PrismaModule],
  controllers: [HealthController],
  providers: [HealthService, HealthReminderService, NotificationsService],
})
export class HealthModule {}
