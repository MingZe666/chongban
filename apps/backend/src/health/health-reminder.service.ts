import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from './notifications.service';

@Injectable()
export class HealthReminderService {
  private readonly logger = new Logger(HealthReminderService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationsService: NotificationsService,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_8AM)
  async handleDueReminders() {
    const now = new Date();
    const remindBefore = new Date(now);
    remindBefore.setDate(now.getDate() + 3);

    const [vaccines, dewormings, medications] = await Promise.all([
      this.prisma.vaccineRecord.findMany({
        where: {
          nextDate: {
            gte: now,
            lte: remindBefore,
          },
        },
        select: {
          id: true,
          petId: true,
          vaccineName: true,
          nextDate: true,
          pet: {
            select: {
              ownerId: true,
            },
          },
        },
      }),
      this.prisma.dewormingRecord.findMany({
        where: {
          nextDueAt: {
            gte: now,
            lte: remindBefore,
          },
        },
        select: {
          id: true,
          petId: true,
          category: true,
          nextDueAt: true,
          pet: {
            select: {
              ownerId: true,
            },
          },
        },
      }),
      this.prisma.medicationReminder.findMany({
        where: {
          isActive: true,
          startDate: {
            lte: now,
          },
          OR: [
            { endDate: null },
            {
              endDate: {
                gte: now,
              },
            },
          ],
        },
        select: {
          id: true,
          medication: true,
          reminderTime: true,
          pet: {
            select: {
              ownerId: true,
              name: true,
            },
          },
        },
      }),
    ]);

    await Promise.all([
      ...vaccines.map((item) =>
        this.notificationsService.send(
          item.pet.ownerId,
          '疫苗提醒',
          `${item.vaccineName} 即将到期，请及时安排接种。`,
        ),
      ),
      ...dewormings.map((item) =>
        this.notificationsService.send(
          item.pet.ownerId,
          '驱虫提醒',
          `${item.category} 驱虫即将到期，请及时处理。`,
        ),
      ),
      ...medications.map((item) =>
        this.notificationsService.send(
          item.pet.ownerId,
          '用药提醒',
          `${item.pet.name} 需要按计划服用 ${item.medication}${item.reminderTime ? `（${item.reminderTime}）` : ''}`,
        ),
      ),
    ]);

    this.logger.log(
      `Reminder scan complete. vaccines=${vaccines.length}, dewormings=${dewormings.length}, medications=${medications.length}`,
    );
  }
}
