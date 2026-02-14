import { SmartFeedingService } from './smart-feeding.service';
export declare class SmartFeedingController {
    private readonly smartFeedingService;
    constructor(smartFeedingService: SmartFeedingService);
    calculate(petId: string, req: any, body?: {
        activityLevel?: 'low' | 'normal' | 'high';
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
        activityLevel: "low" | "normal" | "high";
        neutered: boolean;
        mode: "commercial" | "homemade";
        mealCount: number;
        foodKcalPer100g: number;
        dailyTotalGram: number;
        perMealGrams: number[];
    }>;
    listPlans(petId: string, req: any): Promise<({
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
    createPlan(petId: string, req: any, body: {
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
    updatePlan(id: string, req: any, body: {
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
    deletePlan(id: string, req: any): Promise<{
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
    listMeals(petId: string, req: any, date?: string): Promise<{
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
    createMeal(petId: string, req: any, body: {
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
    updateMeal(id: string, req: any, body: {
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
    deleteMeal(id: string, req: any): Promise<{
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
    getMealSummary(petId: string, req: any, date: string): Promise<{
        date: string;
        totalKcal: number;
        snackKcal: number;
        snackRatio: number;
        warning: string | null;
        remainingKcal: number | null;
    }>;
    barcode(barcode: string): Promise<{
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
    listWaterIntakes(petId: string, req: any, date?: string, startDate?: string, endDate?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        note: string | null;
        amountMl: number;
        source: string;
        recordedAt: Date;
    }[]>;
    createWaterIntake(petId: string, req: any, body: {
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
    deleteWaterIntake(id: string, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        note: string | null;
        amountMl: number;
        source: string;
        recordedAt: Date;
    }>;
    listAllergies(petId: string, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        petId: string;
        ingredient: string;
        severity: string | null;
        note: string | null;
    }[]>;
    addAllergy(petId: string, req: any, body: {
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
}
