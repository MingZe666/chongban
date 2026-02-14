"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const fs = __importStar(require("fs/promises"));
const path_1 = require("path");
const pdfkit_1 = __importDefault(require("pdfkit"));
let HealthService = class HealthService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async assertPetOwnership(petId, userId) {
        const pet = await this.prisma.pet.findUnique({
            where: { id: petId },
            select: { ownerId: true },
        });
        if (!pet) {
            throw new common_1.NotFoundException('Pet not found');
        }
        if (pet.ownerId !== userId) {
            throw new common_1.ForbiddenException('No permission to access this pet');
        }
    }
    async listHealthProfile(petId, userId) {
        await this.assertPetOwnership(petId, userId);
        const [vaccines, dewormings, checkups] = await Promise.all([
            this.prisma.vaccineRecord.findMany({
                where: { petId },
                orderBy: { lastDate: 'desc' },
            }),
            this.prisma.dewormingRecord.findMany({
                where: { petId },
                orderBy: { doneAt: 'desc' },
            }),
            this.prisma.checkupRecord.findMany({
                where: { petId },
                orderBy: { checkupDate: 'desc' },
            }),
        ]);
        return { vaccines, dewormings, checkups };
    }
    async listMedicationReminders(petId, userId) {
        await this.assertPetOwnership(petId, userId);
        return this.prisma.medicationReminder.findMany({
            where: { petId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async createMedicationReminder(petId, userId, data) {
        await this.assertPetOwnership(petId, userId);
        return this.prisma.medicationReminder.create({
            data: {
                petId,
                medication: data.medication,
                dosage: data.dosage,
                frequency: data.frequency,
                startDate: new Date(data.startDate),
                endDate: data.endDate ? new Date(data.endDate) : null,
                reminderTime: data.reminderTime,
                notes: data.notes,
            },
        });
    }
    async updateMedicationReminder(id, userId, data) {
        const record = await this.prisma.medicationReminder.findUnique({ where: { id } });
        if (!record)
            throw new common_1.NotFoundException('Medication reminder not found');
        await this.assertPetOwnership(record.petId, userId);
        return this.prisma.medicationReminder.update({
            where: { id },
            data: {
                medication: data.medication,
                dosage: data.dosage,
                frequency: data.frequency,
                startDate: data.startDate ? new Date(data.startDate) : undefined,
                endDate: data.endDate ? new Date(data.endDate) : undefined,
                reminderTime: data.reminderTime,
                isActive: data.isActive,
                notes: data.notes,
            },
        });
    }
    async listPhysiologicalLogs(petId, userId, query) {
        await this.assertPetOwnership(petId, userId);
        let where = { petId };
        if (query?.startDate && query?.endDate) {
            const start = new Date(query.startDate);
            const end = new Date(query.endDate);
            end.setDate(end.getDate() + 1);
            where = {
                ...where,
                occurredAt: {
                    gte: start,
                    lt: end,
                },
            };
        }
        else if (query?.date) {
            const start = new Date(query.date);
            const end = new Date(query.date);
            end.setDate(end.getDate() + 1);
            where = {
                ...where,
                occurredAt: {
                    gte: start,
                    lt: end,
                },
            };
        }
        return this.prisma.physiologicalLog.findMany({
            where,
            orderBy: { occurredAt: 'desc' },
        });
    }
    async createPhysiologicalLog(petId, userId, data) {
        await this.assertPetOwnership(petId, userId);
        return this.prisma.physiologicalLog.create({
            data: {
                petId,
                type: data.type,
                color: data.color,
                shape: data.shape,
                bristolScore: data.bristolScore,
                photoUrl: data.photoUrl,
                occurredAt: new Date(data.occurredAt),
                notes: data.notes,
            },
        });
    }
    async updatePhysiologicalLog(id, userId, data) {
        const record = await this.prisma.physiologicalLog.findUnique({ where: { id } });
        if (!record)
            throw new common_1.NotFoundException('Physiological log not found');
        await this.assertPetOwnership(record.petId, userId);
        return this.prisma.physiologicalLog.update({
            where: { id },
            data: {
                type: data.type,
                color: data.color,
                shape: data.shape,
                bristolScore: data.bristolScore,
                photoUrl: data.photoUrl,
                occurredAt: data.occurredAt ? new Date(data.occurredAt) : undefined,
                notes: data.notes,
            },
        });
    }
    async deletePhysiologicalLog(id, userId) {
        const record = await this.prisma.physiologicalLog.findUnique({ where: { id } });
        if (!record)
            throw new common_1.NotFoundException('Physiological log not found');
        await this.assertPetOwnership(record.petId, userId);
        return this.prisma.physiologicalLog.delete({ where: { id } });
    }
    async listMedicalDocuments(petId, userId) {
        await this.assertPetOwnership(petId, userId);
        return this.prisma.medicalDocument.findMany({
            where: { petId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async createMedicalDocument(petId, userId, data) {
        await this.assertPetOwnership(petId, userId);
        return this.prisma.medicalDocument.create({
            data: {
                petId,
                category: data.category,
                title: data.title,
                fileUrl: data.fileUrl,
                ocrText: data.ocrText,
                takenAt: data.takenAt ? new Date(data.takenAt) : null,
                notes: data.notes,
            },
        });
    }
    async generateHealthReport(petId, userId, days = 30) {
        await this.assertPetOwnership(petId, userId);
        const pet = await this.prisma.pet.findUnique({ where: { id: petId } });
        if (!pet)
            throw new common_1.NotFoundException('Pet not found');
        const fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - days);
        const [checkups, physiologicalLogs, medications] = await Promise.all([
            this.prisma.checkupRecord.findMany({
                where: { petId, checkupDate: { gte: fromDate } },
                orderBy: { checkupDate: 'desc' },
            }),
            this.prisma.physiologicalLog.findMany({
                where: { petId, occurredAt: { gte: fromDate } },
                orderBy: { occurredAt: 'desc' },
            }),
            this.prisma.medicationReminder.findMany({
                where: { petId, startDate: { gte: fromDate } },
                orderBy: { startDate: 'desc' },
            }),
        ]);
        const document = new pdfkit_1.default({ margin: 36 });
        const chunks = [];
        document.on('data', (chunk) => chunks.push(chunk));
        document.fontSize(20).text('宠伴健康简报', { align: 'center' });
        document.moveDown();
        document.fontSize(12).text(`宠物: ${pet.name}`);
        document.text(`统计周期: 最近 ${days} 天`);
        document.text(`生成时间: ${new Date().toISOString()}`);
        document.moveDown();
        document.fontSize(14).text(`体检记录: ${checkups.length} 条`);
        document.fontSize(12);
        checkups.slice(0, 10).forEach((item) => {
            document.text(`- ${item.checkupDate.toISOString().slice(0, 10)} ${item.diagnosis || '常规体检'}`);
        });
        document.moveDown();
        document.fontSize(14).text(`生理异常日志: ${physiologicalLogs.length} 条`);
        document.fontSize(12);
        physiologicalLogs.slice(0, 10).forEach((item) => {
            document.text(`- ${item.occurredAt.toISOString().slice(0, 10)} ${item.type} ${item.shape || ''}`);
        });
        document.moveDown();
        document.fontSize(14).text(`用药提醒: ${medications.length} 条`);
        document.fontSize(12);
        medications.slice(0, 10).forEach((item) => {
            document.text(`- ${item.startDate.toISOString().slice(0, 10)} ${item.medication} ${item.frequency}`);
        });
        document.end();
        const buffer = await new Promise((resolve) => {
            document.on('end', () => resolve(Buffer.concat(chunks)));
        });
        const reportDir = (0, path_1.join)(process.cwd(), 'uploads', 'reports');
        await fs.mkdir(reportDir, { recursive: true });
        const filename = `health-report-${petId}-${Date.now()}.pdf`;
        const filePath = (0, path_1.join)(reportDir, filename);
        await fs.writeFile(filePath, buffer);
        return {
            url: `/uploads/reports/${filename}`,
            summary: {
                checkups: checkups.length,
                physiologicalLogs: physiologicalLogs.length,
                medications: medications.length,
            },
        };
    }
    async createVaccine(petId, userId, data) {
        await this.assertPetOwnership(petId, userId);
        return this.prisma.vaccineRecord.create({
            data: {
                petId,
                vaccineName: data.vaccineName,
                lastDate: new Date(data.lastDate),
                nextDate: data.nextDate ? new Date(data.nextDate) : null,
                notes: data.notes,
            },
        });
    }
    async updateVaccine(id, userId, data) {
        const record = await this.prisma.vaccineRecord.findUnique({ where: { id } });
        if (!record)
            throw new common_1.NotFoundException('Vaccine record not found');
        await this.assertPetOwnership(record.petId, userId);
        return this.prisma.vaccineRecord.update({
            where: { id },
            data: {
                vaccineName: data.vaccineName,
                lastDate: data.lastDate ? new Date(data.lastDate) : undefined,
                nextDate: data.nextDate ? new Date(data.nextDate) : undefined,
                notes: data.notes,
            },
        });
    }
    async createDeworming(petId, userId, data) {
        await this.assertPetOwnership(petId, userId);
        return this.prisma.dewormingRecord.create({
            data: {
                petId,
                category: data.category,
                doneAt: new Date(data.doneAt),
                nextDueAt: data.nextDueAt ? new Date(data.nextDueAt) : null,
                notes: data.notes,
            },
        });
    }
    async updateDeworming(id, userId, data) {
        const record = await this.prisma.dewormingRecord.findUnique({ where: { id } });
        if (!record)
            throw new common_1.NotFoundException('Deworming record not found');
        await this.assertPetOwnership(record.petId, userId);
        return this.prisma.dewormingRecord.update({
            where: { id },
            data: {
                category: data.category,
                doneAt: data.doneAt ? new Date(data.doneAt) : undefined,
                nextDueAt: data.nextDueAt ? new Date(data.nextDueAt) : undefined,
                notes: data.notes,
            },
        });
    }
    async createCheckup(petId, userId, data) {
        await this.assertPetOwnership(petId, userId);
        return this.prisma.checkupRecord.create({
            data: {
                petId,
                checkupDate: new Date(data.checkupDate),
                hospital: data.hospital,
                diagnosis: data.diagnosis,
                weight: data.weight,
                notes: data.notes,
            },
        });
    }
    async updateCheckup(id, userId, data) {
        const record = await this.prisma.checkupRecord.findUnique({ where: { id } });
        if (!record)
            throw new common_1.NotFoundException('Checkup record not found');
        await this.assertPetOwnership(record.petId, userId);
        return this.prisma.checkupRecord.update({
            where: { id },
            data: {
                checkupDate: data.checkupDate ? new Date(data.checkupDate) : undefined,
                hospital: data.hospital,
                diagnosis: data.diagnosis,
                weight: data.weight,
                notes: data.notes,
            },
        });
    }
};
exports.HealthService = HealthService;
exports.HealthService = HealthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HealthService);
//# sourceMappingURL=health.service.js.map