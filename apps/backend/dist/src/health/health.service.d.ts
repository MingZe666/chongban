import { PrismaService } from '../prisma/prisma.service';
export declare class HealthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private assertPetOwnership;
    listHealthProfile(petId: string, userId: string): Promise<{
        vaccines: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            petId: string;
            vaccineName: string;
            lastDate: Date;
            nextDate: Date | null;
            notes: string | null;
        }[];
        dewormings: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            petId: string;
            notes: string | null;
            category: string;
            doneAt: Date;
            nextDueAt: Date | null;
        }[];
        checkups: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            weight: number | null;
            petId: string;
            notes: string | null;
            checkupDate: Date;
            hospital: string | null;
            diagnosis: string | null;
        }[];
    }>;
    listMedicationReminders(petId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        medication: string;
        dosage: string | null;
        frequency: string;
        startDate: Date;
        endDate: Date | null;
        reminderTime: string | null;
        isActive: boolean;
    }[]>;
    createMedicationReminder(petId: string, userId: string, data: {
        medication: string;
        dosage?: string;
        frequency: string;
        startDate: string;
        endDate?: string;
        reminderTime?: string;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        medication: string;
        dosage: string | null;
        frequency: string;
        startDate: Date;
        endDate: Date | null;
        reminderTime: string | null;
        isActive: boolean;
    }>;
    updateMedicationReminder(id: string, userId: string, data: {
        medication?: string;
        dosage?: string;
        frequency?: string;
        startDate?: string;
        endDate?: string;
        reminderTime?: string;
        isActive?: boolean;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        medication: string;
        dosage: string | null;
        frequency: string;
        startDate: Date;
        endDate: Date | null;
        reminderTime: string | null;
        isActive: boolean;
    }>;
    listPhysiologicalLogs(petId: string, userId: string, query?: {
        date?: string;
        startDate?: string;
        endDate?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        type: string;
        color: string | null;
        shape: string | null;
        bristolScore: number | null;
        photoUrl: string | null;
        occurredAt: Date;
    }[]>;
    createPhysiologicalLog(petId: string, userId: string, data: {
        type: string;
        color?: string;
        shape?: string;
        bristolScore?: number;
        photoUrl?: string;
        occurredAt: string;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        type: string;
        color: string | null;
        shape: string | null;
        bristolScore: number | null;
        photoUrl: string | null;
        occurredAt: Date;
    }>;
    updatePhysiologicalLog(id: string, userId: string, data: {
        type?: string;
        color?: string;
        shape?: string;
        bristolScore?: number;
        photoUrl?: string;
        occurredAt?: string;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        type: string;
        color: string | null;
        shape: string | null;
        bristolScore: number | null;
        photoUrl: string | null;
        occurredAt: Date;
    }>;
    deletePhysiologicalLog(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        type: string;
        color: string | null;
        shape: string | null;
        bristolScore: number | null;
        photoUrl: string | null;
        occurredAt: Date;
    }>;
    listMedicalDocuments(petId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        category: string;
        title: string;
        fileUrl: string;
        ocrText: string | null;
        takenAt: Date | null;
    }[]>;
    createMedicalDocument(petId: string, userId: string, data: {
        category: string;
        title: string;
        fileUrl: string;
        ocrText?: string;
        takenAt?: string;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        category: string;
        title: string;
        fileUrl: string;
        ocrText: string | null;
        takenAt: Date | null;
    }>;
    generateHealthReport(petId: string, userId: string, days?: number): Promise<{
        url: string;
        summary: {
            checkups: number;
            physiologicalLogs: number;
            medications: number;
        };
    }>;
    createVaccine(petId: string, userId: string, data: {
        vaccineName: string;
        lastDate: string;
        nextDate?: string;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        vaccineName: string;
        lastDate: Date;
        nextDate: Date | null;
        notes: string | null;
    }>;
    updateVaccine(id: string, userId: string, data: {
        vaccineName?: string;
        lastDate?: string;
        nextDate?: string;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        vaccineName: string;
        lastDate: Date;
        nextDate: Date | null;
        notes: string | null;
    }>;
    createDeworming(petId: string, userId: string, data: {
        category: string;
        doneAt: string;
        nextDueAt?: string;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        category: string;
        doneAt: Date;
        nextDueAt: Date | null;
    }>;
    updateDeworming(id: string, userId: string, data: {
        category?: string;
        doneAt?: string;
        nextDueAt?: string;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        notes: string | null;
        category: string;
        doneAt: Date;
        nextDueAt: Date | null;
    }>;
    createCheckup(petId: string, userId: string, data: {
        checkupDate: string;
        hospital?: string;
        diagnosis?: string;
        weight?: number;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        weight: number | null;
        petId: string;
        notes: string | null;
        checkupDate: Date;
        hospital: string | null;
        diagnosis: string | null;
    }>;
    updateCheckup(id: string, userId: string, data: {
        checkupDate?: string;
        hospital?: string;
        diagnosis?: string;
        weight?: number;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        weight: number | null;
        petId: string;
        notes: string | null;
        checkupDate: Date;
        hospital: string | null;
        diagnosis: string | null;
    }>;
}
