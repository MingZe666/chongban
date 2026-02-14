import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as fs from 'fs/promises';
import { join } from 'path';
import PDFDocument from 'pdfkit';

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  private async assertPetOwnership(petId: string, userId: string) {
    const pet = await this.prisma.pet.findUnique({
      where: { id: petId },
      select: { ownerId: true },
    });

    if (!pet) {
      throw new NotFoundException('Pet not found');
    }

    if (pet.ownerId !== userId) {
      throw new ForbiddenException('No permission to access this pet');
    }
  }

  async listHealthProfile(petId: string, userId: string) {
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

  async listMedicationReminders(petId: string, userId: string) {
    await this.assertPetOwnership(petId, userId);
    return this.prisma.medicationReminder.findMany({
      where: { petId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createMedicationReminder(
    petId: string,
    userId: string,
    data: {
      medication: string;
      dosage?: string;
      frequency: string;
      startDate: string;
      endDate?: string;
      reminderTime?: string;
      notes?: string;
    },
  ) {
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

  async updateMedicationReminder(
    id: string,
    userId: string,
    data: {
      medication?: string;
      dosage?: string;
      frequency?: string;
      startDate?: string;
      endDate?: string;
      reminderTime?: string;
      isActive?: boolean;
      notes?: string;
    },
  ) {
    const record = await this.prisma.medicationReminder.findUnique({ where: { id } });
    if (!record) throw new NotFoundException('Medication reminder not found');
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

  async listPhysiologicalLogs(
    petId: string,
    userId: string,
    query?: { date?: string; startDate?: string; endDate?: string },
  ) {
    await this.assertPetOwnership(petId, userId);

    let where: any = { petId };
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
    } else if (query?.date) {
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

  async createPhysiologicalLog(
    petId: string,
    userId: string,
    data: {
      type: string;
      color?: string;
      shape?: string;
      bristolScore?: number;
      photoUrl?: string;
      occurredAt: string;
      notes?: string;
    },
  ) {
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

  async updatePhysiologicalLog(
    id: string,
    userId: string,
    data: {
      type?: string;
      color?: string;
      shape?: string;
      bristolScore?: number;
      photoUrl?: string;
      occurredAt?: string;
      notes?: string;
    },
  ) {
    const record = await this.prisma.physiologicalLog.findUnique({ where: { id } });
    if (!record) throw new NotFoundException('Physiological log not found');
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

  async deletePhysiologicalLog(id: string, userId: string) {
    const record = await this.prisma.physiologicalLog.findUnique({ where: { id } });
    if (!record) throw new NotFoundException('Physiological log not found');
    await this.assertPetOwnership(record.petId, userId);
    return this.prisma.physiologicalLog.delete({ where: { id } });
  }

  async listMedicalDocuments(petId: string, userId: string) {
    await this.assertPetOwnership(petId, userId);
    return this.prisma.medicalDocument.findMany({
      where: { petId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createMedicalDocument(
    petId: string,
    userId: string,
    data: {
      category: string;
      title: string;
      fileUrl: string;
      ocrText?: string;
      takenAt?: string;
      notes?: string;
    },
  ) {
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

  async generateHealthReport(petId: string, userId: string, days = 30) {
    await this.assertPetOwnership(petId, userId);

    const pet = await this.prisma.pet.findUnique({ where: { id: petId } });
    if (!pet) throw new NotFoundException('Pet not found');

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

    const document = new PDFDocument({ margin: 36 });
    const chunks: Buffer[] = [];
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

    const buffer = await new Promise<Buffer>((resolve) => {
      document.on('end', () => resolve(Buffer.concat(chunks)));
    });

    const reportDir = join(process.cwd(), 'uploads', 'reports');
    await fs.mkdir(reportDir, { recursive: true });

    const filename = `health-report-${petId}-${Date.now()}.pdf`;
    const filePath = join(reportDir, filename);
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

  async createVaccine(
    petId: string,
    userId: string,
    data: { vaccineName: string; lastDate: string; nextDate?: string; notes?: string },
  ) {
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

  async updateVaccine(
    id: string,
    userId: string,
    data: { vaccineName?: string; lastDate?: string; nextDate?: string; notes?: string },
  ) {
    const record = await this.prisma.vaccineRecord.findUnique({ where: { id } });
    if (!record) throw new NotFoundException('Vaccine record not found');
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

  async createDeworming(
    petId: string,
    userId: string,
    data: { category: string; doneAt: string; nextDueAt?: string; notes?: string },
  ) {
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

  async updateDeworming(
    id: string,
    userId: string,
    data: { category?: string; doneAt?: string; nextDueAt?: string; notes?: string },
  ) {
    const record = await this.prisma.dewormingRecord.findUnique({ where: { id } });
    if (!record) throw new NotFoundException('Deworming record not found');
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

  async createCheckup(
    petId: string,
    userId: string,
    data: {
      checkupDate: string;
      hospital?: string;
      diagnosis?: string;
      weight?: number;
      notes?: string;
    },
  ) {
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

  async updateCheckup(
    id: string,
    userId: string,
    data: {
      checkupDate?: string;
      hospital?: string;
      diagnosis?: string;
      weight?: number;
      notes?: string;
    },
  ) {
    const record = await this.prisma.checkupRecord.findUnique({ where: { id } });
    if (!record) throw new NotFoundException('Checkup record not found');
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
}
