import { HealthService } from './health.service';
export declare class HealthController {
    private readonly healthService;
    constructor(healthService: HealthService);
    list(petId: string, req: any): Promise<{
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
    createVaccine(petId: string, req: any, body: {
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
    updateVaccine(id: string, req: any, body: {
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
    createDeworming(petId: string, req: any, body: {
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
    updateDeworming(id: string, req: any, body: {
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
    createCheckup(petId: string, req: any, body: {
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
    updateCheckup(id: string, req: any, body: {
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
    listMedications(petId: string, req: any): Promise<{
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
    createMedication(petId: string, req: any, body: {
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
    updateMedication(id: string, req: any, body: {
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
    listPhysiologicalLogs(petId: string, req: any, date?: string, startDate?: string, endDate?: string): Promise<{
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
    createPhysiologicalLog(petId: string, req: any, body: {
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
    updatePhysiologicalLog(id: string, req: any, body: {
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
    deletePhysiologicalLog(id: string, req: any): Promise<{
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
    listDocuments(petId: string, req: any): Promise<{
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
    createDocument(petId: string, req: any, body: {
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
    generateReport(petId: string, req: any, days?: string): Promise<{
        url: string;
        summary: {
            checkups: number;
            physiologicalLogs: number;
            medications: number;
        };
    }>;
}
