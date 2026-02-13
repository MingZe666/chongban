"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var HealthReminderService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthReminderService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("./notifications.service");
let HealthReminderService = HealthReminderService_1 = class HealthReminderService {
    prisma;
    notificationsService;
    logger = new common_1.Logger(HealthReminderService_1.name);
    constructor(prisma, notificationsService) {
        this.prisma = prisma;
        this.notificationsService = notificationsService;
    }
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
            ...vaccines.map((item) => this.notificationsService.send(item.pet.ownerId, '疫苗提醒', `${item.vaccineName} 即将到期，请及时安排接种。`)),
            ...dewormings.map((item) => this.notificationsService.send(item.pet.ownerId, '驱虫提醒', `${item.category} 驱虫即将到期，请及时处理。`)),
            ...medications.map((item) => this.notificationsService.send(item.pet.ownerId, '用药提醒', `${item.pet.name} 需要按计划服用 ${item.medication}${item.reminderTime ? `（${item.reminderTime}）` : ''}`)),
        ]);
        this.logger.log(`Reminder scan complete. vaccines=${vaccines.length}, dewormings=${dewormings.length}, medications=${medications.length}`);
    }
};
exports.HealthReminderService = HealthReminderService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_8AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HealthReminderService.prototype, "handleDueReminders", null);
exports.HealthReminderService = HealthReminderService = HealthReminderService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], HealthReminderService);
//# sourceMappingURL=health-reminder.service.js.map