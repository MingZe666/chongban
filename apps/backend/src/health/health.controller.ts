import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { HealthService } from './health.service';

@Controller('health')
@UseGuards(JwtAuthGuard)
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get(':petId')
  list(@Param('petId') petId: string, @Request() req: any) {
    return this.healthService.listHealthProfile(petId, req.user.userId);
  }

  @Post(':petId/vaccines')
  createVaccine(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body() body: { vaccineName: string; lastDate: string; nextDate?: string; notes?: string },
  ) {
    return this.healthService.createVaccine(petId, req.user.userId, body);
  }

  @Patch('vaccines/:id')
  updateVaccine(
    @Param('id') id: string,
    @Request() req: any,
    @Body() body: { vaccineName?: string; lastDate?: string; nextDate?: string; notes?: string },
  ) {
    return this.healthService.updateVaccine(id, req.user.userId, body);
  }

  @Post(':petId/dewormings')
  createDeworming(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body() body: { category: string; doneAt: string; nextDueAt?: string; notes?: string },
  ) {
    return this.healthService.createDeworming(petId, req.user.userId, body);
  }

  @Patch('dewormings/:id')
  updateDeworming(
    @Param('id') id: string,
    @Request() req: any,
    @Body() body: { category?: string; doneAt?: string; nextDueAt?: string; notes?: string },
  ) {
    return this.healthService.updateDeworming(id, req.user.userId, body);
  }

  @Post(':petId/checkups')
  createCheckup(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body()
    body: {
      checkupDate: string;
      hospital?: string;
      diagnosis?: string;
      weight?: number;
      notes?: string;
    },
  ) {
    return this.healthService.createCheckup(petId, req.user.userId, body);
  }

  @Patch('checkups/:id')
  updateCheckup(
    @Param('id') id: string,
    @Request() req: any,
    @Body()
    body: {
      checkupDate?: string;
      hospital?: string;
      diagnosis?: string;
      weight?: number;
      notes?: string;
    },
  ) {
    return this.healthService.updateCheckup(id, req.user.userId, body);
  }

  @Get(':petId/medications')
  listMedications(@Param('petId') petId: string, @Request() req: any) {
    return this.healthService.listMedicationReminders(petId, req.user.userId);
  }

  @Post(':petId/medications')
  createMedication(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body()
    body: {
      medication: string;
      dosage?: string;
      frequency: string;
      startDate: string;
      endDate?: string;
      reminderTime?: string;
      notes?: string;
    },
  ) {
    return this.healthService.createMedicationReminder(petId, req.user.userId, body);
  }

  @Patch('medications/:id')
  updateMedication(
    @Param('id') id: string,
    @Request() req: any,
    @Body()
    body: {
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
    return this.healthService.updateMedicationReminder(id, req.user.userId, body);
  }

  @Get(':petId/physiological-logs')
  listPhysiologicalLogs(
    @Param('petId') petId: string,
    @Request() req: any,
    @Query('date') date?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.healthService.listPhysiologicalLogs(petId, req.user.userId, {
      date,
      startDate,
      endDate,
    });
  }

  @Post(':petId/physiological-logs')
  createPhysiologicalLog(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body()
    body: {
      type: string;
      color?: string;
      shape?: string;
      bristolScore?: number;
      photoUrl?: string;
      occurredAt: string;
      notes?: string;
    },
  ) {
    return this.healthService.createPhysiologicalLog(petId, req.user.userId, body);
  }

  @Patch('physiological-logs/:id')
  updatePhysiologicalLog(
    @Param('id') id: string,
    @Request() req: any,
    @Body()
    body: {
      type?: string;
      color?: string;
      shape?: string;
      bristolScore?: number;
      photoUrl?: string;
      occurredAt?: string;
      notes?: string;
    },
  ) {
    return this.healthService.updatePhysiologicalLog(id, req.user.userId, body);
  }

  @Delete('physiological-logs/:id')
  deletePhysiologicalLog(@Param('id') id: string, @Request() req: any) {
    return this.healthService.deletePhysiologicalLog(id, req.user.userId);
  }

  @Get(':petId/documents')
  listDocuments(@Param('petId') petId: string, @Request() req: any) {
    return this.healthService.listMedicalDocuments(petId, req.user.userId);
  }

  @Post(':petId/documents')
  createDocument(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body()
    body: {
      category: string;
      title: string;
      fileUrl: string;
      ocrText?: string;
      takenAt?: string;
      notes?: string;
    },
  ) {
    return this.healthService.createMedicalDocument(petId, req.user.userId, body);
  }

  @Get(':petId/report')
  generateReport(
    @Param('petId') petId: string,
    @Request() req: any,
    @Query('days') days?: string,
  ) {
    return this.healthService.generateHealthReport(
      petId,
      req.user.userId,
      days ? Number(days) : 30,
    );
  }
}
