import { PrismaService } from '../prisma/prisma.service';
type ActivityLevel = 'low' | 'normal' | 'high';
export declare class SmartFeedingService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private assertPetOwnership;
    private getDerFactor;
    calculateDailyCalories(petId: string, userId: string, options?: {
        activityLevel?: ActivityLevel;
        neutered?: boolean;
        mealCount?: 2 | 3;
        foodKcalPer100g?: number;
        mode?: 'commercial' | 'homemade';
    }): Promise<{
        petId: string;
        petName: string;
        weightKg: number;
        rer: number;
        der: number;
        factor: number;
        activityLevel: ActivityLevel;
        neutered: boolean;
        mode: "commercial" | "homemade";
        mealCount: number;
        foodKcalPer100g: number;
        dailyTotalGram: number;
        perMealGrams: number[];
    }>;
    private getAllergyWarning;
    createFeedingPlan(petId: string, userId: string, data: {
        mode: string;
        targetKcal: number;
        foodId?: string;
        dailyGram?: number;
        snackRatio?: number;
        startDate: string;
        endDate?: string;
        note?: string;
    }): Promise<{
        plan: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            petId: string;
            startDate: Date;
            endDate: Date | null;
            note: string | null;
            mode: string;
            targetKcal: number;
            dailyGram: number | null;
            snackRatio: number;
            foodId: string | null;
        };
        allergyWarning: {
            risk: string;
            message: string;
            ingredients: string[];
        } | null;
    }>;
    listFeedingPlans(petId: string, userId: string): Promise<({
        food: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            category: string;
            barcode: string | null;
            brand: string;
            productName: string;
            kcalPer100g: number;
            proteinPercent: number | null;
            fatPercent: number | null;
            fiberPercent: number | null;
            moisturePercent: number | null;
            ingredients: string | null;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        startDate: Date;
        endDate: Date | null;
        note: string | null;
        mode: string;
        targetKcal: number;
        dailyGram: number | null;
        snackRatio: number;
        foodId: string | null;
    })[]>;
    updateFeedingPlan(id: string, userId: string, data: {
        mode?: string;
        targetKcal?: number;
        foodId?: string;
        dailyGram?: number;
        snackRatio?: number;
        startDate?: string;
        endDate?: string;
        note?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        startDate: Date;
        endDate: Date | null;
        note: string | null;
        mode: string;
        targetKcal: number;
        dailyGram: number | null;
        snackRatio: number;
        foodId: string | null;
    }>;
    deleteFeedingPlan(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        startDate: Date;
        endDate: Date | null;
        note: string | null;
        mode: string;
        targetKcal: number;
        dailyGram: number | null;
        snackRatio: number;
        foodId: string | null;
    }>;
    createMealRecord(petId: string, userId: string, data: {
        foodId?: string;
        name: string;
        amountGram: number;
        kcal: number;
        isSnack?: boolean;
        eatenAt: string;
        note?: string;
    }): Promise<{
        record: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            petId: string;
            note: string | null;
            foodId: string | null;
            amountGram: number;
            kcal: number;
            isSnack: boolean;
            eatenAt: Date;
        };
        allergyWarning: {
            risk: string;
            message: string;
            ingredients: string[];
        } | null;
    }>;
    listMealRecords(petId: string, userId: string, date?: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        note: string | null;
        foodId: string | null;
        amountGram: number;
        kcal: number;
        isSnack: boolean;
        eatenAt: Date;
    }[]>;
    updateMealRecord(id: string, userId: string, data: {
        name?: string;
        amountGram?: number;
        kcal?: number;
        isSnack?: boolean;
        eatenAt?: string;
        note?: string;
    }): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        note: string | null;
        foodId: string | null;
        amountGram: number;
        kcal: number;
        isSnack: boolean;
        eatenAt: Date;
    }>;
    deleteMealRecord(id: string, userId: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        note: string | null;
        foodId: string | null;
        amountGram: number;
        kcal: number;
        isSnack: boolean;
        eatenAt: Date;
    }>;
    getMealSummary(petId: string, userId: string, date: string): Promise<{
        date: string;
        totalKcal: number;
        snackKcal: number;
        snackRatio: number;
        warning: string | null;
        remainingKcal: number | null;
    }>;
    lookupFoodByBarcode(barcode: string): Promise<{
        source: string;
        food: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            category: string;
            barcode: string | null;
            brand: string;
            productName: string;
            kcalPer100g: number;
            proteinPercent: number | null;
            fatPercent: number | null;
            fiberPercent: number | null;
            moisturePercent: number | null;
            ingredients: string | null;
        };
    }>;
    createWaterIntake(petId: string, userId: string, data: {
        amountMl: number;
        source: string;
        recordedAt: string;
        note?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        note: string | null;
        amountMl: number;
        source: string;
        recordedAt: Date;
    }>;
    listWaterIntakes(petId: string, userId: string, query?: {
        date?: string;
        startDate?: string;
        endDate?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        note: string | null;
        amountMl: number;
        source: string;
        recordedAt: Date;
    }[]>;
    deleteWaterIntake(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        note: string | null;
        amountMl: number;
        source: string;
        recordedAt: Date;
    }>;
    addAllergy(petId: string, userId: string, data: {
        ingredient: string;
        severity?: string;
        note?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        ingredient: string;
        severity: string | null;
        note: string | null;
    }>;
    listAllergies(petId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        ingredient: string;
        severity: string | null;
        note: string | null;
    }[]>;
}
export {};
