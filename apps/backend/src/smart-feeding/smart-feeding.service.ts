import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

type ActivityLevel = 'low' | 'normal' | 'high';

@Injectable()
export class SmartFeedingService {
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

  private getDerFactor(activity: ActivityLevel, neutered?: boolean) {
    const base = activity === 'high' ? 1.8 : activity === 'low' ? 1.2 : 1.6;
    return neutered ? Math.max(base - 0.2, 1.0) : base;
  }

  async calculateDailyCalories(
    petId: string,
    userId: string,
    options?: {
      activityLevel?: ActivityLevel;
      neutered?: boolean;
      mealCount?: 2 | 3;
      foodKcalPer100g?: number;
      mode?: 'commercial' | 'homemade';
    },
  ) {
    await this.assertPetOwnership(petId, userId);

    const pet = await this.prisma.pet.findUnique({
      where: { id: petId },
      select: {
        id: true,
        name: true,
        weight: true,
      },
    });

    if (!pet || !pet.weight) {
      throw new NotFoundException('Pet weight is required for calorie calculation');
    }

    const rer = 70 * Math.pow(pet.weight, 0.75);
    const activity = options?.activityLevel || 'normal';
    const factor = this.getDerFactor(activity, options?.neutered);
    const der = rer * factor;
    const mode = options?.mode || 'commercial';
    const mealCount = options?.mealCount === 3 ? 3 : 2;
    const foodKcalPer100g = options?.foodKcalPer100g && options.foodKcalPer100g > 0 ? options.foodKcalPer100g : 360;
    const dailyTotalGram = (der / foodKcalPer100g) * 100;
    const perMealGram = dailyTotalGram / mealCount;

    return {
      petId: pet.id,
      petName: pet.name,
      weightKg: pet.weight,
      rer: Number(rer.toFixed(2)),
      der: Number(der.toFixed(2)),
      factor,
      activityLevel: activity,
      neutered: options?.neutered ?? false,
      mode,
      mealCount,
      foodKcalPer100g,
      dailyTotalGram: Number(dailyTotalGram.toFixed(2)),
      perMealGrams: Array.from({ length: mealCount }, () => Number(perMealGram.toFixed(2))),
    };
  }

  private async getAllergyWarning(petId: string, ingredients?: string | null) {
    if (!ingredients) {
      return null;
    }

    const allergies = await this.prisma.petAllergy.findMany({ where: { petId } });
    const lower = ingredients.toLowerCase();
    const matched = allergies
      .map((item) => item.ingredient)
      .filter((ingredient) => lower.includes(ingredient.toLowerCase()));

    if (!matched.length) {
      return null;
    }

    return {
      risk: 'high',
      message: `含致敏成分: ${matched.join('、')}`,
      ingredients: matched,
    };
  }

  async createFeedingPlan(
    petId: string,
    userId: string,
    data: {
      mode: string;
      targetKcal: number;
      foodId?: string;
      dailyGram?: number;
      snackRatio?: number;
      startDate: string;
      endDate?: string;
      note?: string;
    },
  ) {
    await this.assertPetOwnership(petId, userId);

    let allergyWarning = null;
    if (data.foodId) {
      const food = await this.prisma.petFood.findUnique({ where: { id: data.foodId } });
      allergyWarning = await this.getAllergyWarning(petId, food?.ingredients);
    }

    const plan = await this.prisma.feedingPlan.create({
      data: {
        petId,
        mode: data.mode,
        targetKcal: data.targetKcal,
        foodId: data.foodId,
        dailyGram: data.dailyGram,
        snackRatio: data.snackRatio ?? 0.1,
        startDate: new Date(data.startDate),
        endDate: data.endDate ? new Date(data.endDate) : null,
        note: data.note,
      },
    });

    return { plan, allergyWarning };
  }

  async listFeedingPlans(petId: string, userId: string) {
    await this.assertPetOwnership(petId, userId);
    return this.prisma.feedingPlan.findMany({
      where: { petId },
      include: { food: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateFeedingPlan(
    id: string,
    userId: string,
    data: {
      mode?: string;
      targetKcal?: number;
      foodId?: string;
      dailyGram?: number;
      snackRatio?: number;
      startDate?: string;
      endDate?: string;
      note?: string;
    },
  ) {
    const plan = await this.prisma.feedingPlan.findUnique({ where: { id } });
    if (!plan) throw new NotFoundException('Feeding plan not found');
    await this.assertPetOwnership(plan.petId, userId);

    return this.prisma.feedingPlan.update({
      where: { id },
      data: {
        mode: data.mode,
        targetKcal: data.targetKcal,
        foodId: data.foodId,
        dailyGram: data.dailyGram,
        snackRatio: data.snackRatio,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        endDate: data.endDate ? new Date(data.endDate) : undefined,
        note: data.note,
      },
    });
  }

  async deleteFeedingPlan(id: string, userId: string) {
    const plan = await this.prisma.feedingPlan.findUnique({ where: { id } });
    if (!plan) throw new NotFoundException('Feeding plan not found');
    await this.assertPetOwnership(plan.petId, userId);
    return this.prisma.feedingPlan.delete({ where: { id } });
  }

  async createMealRecord(
    petId: string,
    userId: string,
    data: {
      foodId?: string;
      name: string;
      amountGram: number;
      kcal: number;
      isSnack?: boolean;
      eatenAt: string;
      note?: string;
    },
  ) {
    await this.assertPetOwnership(petId, userId);

    let allergyWarning = null;
    if (data.foodId) {
      const food = await this.prisma.petFood.findUnique({ where: { id: data.foodId } });
      allergyWarning = await this.getAllergyWarning(petId, food?.ingredients);
    }

    const record = await this.prisma.mealRecord.create({
      data: {
        petId,
        foodId: data.foodId,
        name: data.name,
        amountGram: data.amountGram,
        kcal: data.kcal,
        isSnack: data.isSnack ?? false,
        eatenAt: new Date(data.eatenAt),
        note: data.note,
      },
    });

    return { record, allergyWarning };
  }

  async listMealRecords(petId: string, userId: string, date?: string) {
    await this.assertPetOwnership(petId, userId);

    let where: any = { petId };
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      where = {
        ...where,
        eatenAt: {
          gte: start,
          lt: end,
        },
      };
    }

    return this.prisma.mealRecord.findMany({
      where,
      orderBy: { eatenAt: 'desc' },
    });
  }

  async updateMealRecord(
    id: string,
    userId: string,
    data: {
      name?: string;
      amountGram?: number;
      kcal?: number;
      isSnack?: boolean;
      eatenAt?: string;
      note?: string;
    },
  ) {
    const record = await this.prisma.mealRecord.findUnique({ where: { id } });
    if (!record) throw new NotFoundException('Meal record not found');
    await this.assertPetOwnership(record.petId, userId);

    return this.prisma.mealRecord.update({
      where: { id },
      data: {
        name: data.name,
        amountGram: data.amountGram,
        kcal: data.kcal,
        isSnack: data.isSnack,
        eatenAt: data.eatenAt ? new Date(data.eatenAt) : undefined,
        note: data.note,
      },
    });
  }

  async deleteMealRecord(id: string, userId: string) {
    const record = await this.prisma.mealRecord.findUnique({ where: { id } });
    if (!record) throw new NotFoundException('Meal record not found');
    await this.assertPetOwnership(record.petId, userId);
    return this.prisma.mealRecord.delete({ where: { id } });
  }

  async getMealSummary(petId: string, userId: string, date: string) {
    await this.assertPetOwnership(petId, userId);

    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);

    const [records, activePlan] = await Promise.all([
      this.prisma.mealRecord.findMany({
        where: {
          petId,
          eatenAt: {
            gte: start,
            lt: end,
          },
        },
      }),
      this.prisma.feedingPlan.findFirst({
        where: {
          petId,
          startDate: { lte: end },
          OR: [{ endDate: null }, { endDate: { gte: start } }],
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    const totalKcal = records.reduce((sum, item) => sum + item.kcal, 0);
    const snackKcal = records.filter((item) => item.isSnack).reduce((sum, item) => sum + item.kcal, 0);
    const snackRatio = totalKcal > 0 ? snackKcal / totalKcal : 0;
    const allowedSnackRatio = activePlan?.snackRatio ?? 0.1;

    return {
      date,
      totalKcal: Number(totalKcal.toFixed(2)),
      snackKcal: Number(snackKcal.toFixed(2)),
      snackRatio: Number((snackRatio * 100).toFixed(2)),
      warning:
        snackRatio > allowedSnackRatio
          ? `零食热量占比已超 ${(allowedSnackRatio * 100).toFixed(0)}%，建议减少主粮或零食`
          : null,
      remainingKcal:
        activePlan?.targetKcal != null ? Number((activePlan.targetKcal - totalKcal).toFixed(2)) : null,
    };
  }

  async lookupFoodByBarcode(barcode: string) {
    const existing = await this.prisma.petFood.findUnique({ where: { barcode } });
    if (existing) {
      return { source: 'local', food: existing };
    }

    const response = await fetch(`https://world.openfoodfacts.org/api/v0/product/${barcode}.json`);
    if (!response.ok) {
      throw new NotFoundException('Barcode lookup failed');
    }

    const data: any = await response.json();
    if (data.status !== 1 || !data.product) {
      throw new NotFoundException('Food not found from external API');
    }

    const product = data.product;
    const food = await this.prisma.petFood.create({
      data: {
        brand: product.brands || 'Unknown',
        productName: product.product_name || `Barcode-${barcode}`,
        barcode,
        category: product.categories || 'Commercial',
        kcalPer100g: Number(product.nutriments?.['energy-kcal_100g'] || 0),
        proteinPercent: product.nutriments?.proteins_100g
          ? Number(product.nutriments?.proteins_100g)
          : null,
        fatPercent: product.nutriments?.fat_100g ? Number(product.nutriments?.fat_100g) : null,
        fiberPercent: product.nutriments?.fiber_100g ? Number(product.nutriments?.fiber_100g) : null,
        moisturePercent: null,
        ingredients: product.ingredients_text || null,
      },
    });

    return { source: 'external', food };
  }

  async createWaterIntake(
    petId: string,
    userId: string,
    data: { amountMl: number; source: string; recordedAt: string; note?: string },
  ) {
    await this.assertPetOwnership(petId, userId);
    return this.prisma.waterIntake.create({
      data: {
        petId,
        amountMl: data.amountMl,
        source: data.source,
        recordedAt: new Date(data.recordedAt),
        note: data.note,
      },
    });
  }

  async listWaterIntakes(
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
        recordedAt: {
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
        recordedAt: {
          gte: start,
          lt: end,
        },
      };
    }

    return this.prisma.waterIntake.findMany({
      where,
      orderBy: { recordedAt: 'desc' },
    });
  }

  async deleteWaterIntake(id: string, userId: string) {
    const record = await this.prisma.waterIntake.findUnique({ where: { id } });
    if (!record) throw new NotFoundException('Water intake not found');
    await this.assertPetOwnership(record.petId, userId);
    return this.prisma.waterIntake.delete({ where: { id } });
  }

  async addAllergy(
    petId: string,
    userId: string,
    data: { ingredient: string; severity?: string; note?: string },
  ) {
    await this.assertPetOwnership(petId, userId);
    return this.prisma.petAllergy.upsert({
      where: {
        petId_ingredient: {
          petId,
          ingredient: data.ingredient,
        },
      },
      create: {
        petId,
        ingredient: data.ingredient,
        severity: data.severity,
        note: data.note,
      },
      update: {
        severity: data.severity,
        note: data.note,
      },
    });
  }

  async listAllergies(petId: string, userId: string) {
    await this.assertPetOwnership(petId, userId);
    return this.prisma.petAllergy.findMany({
      where: { petId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
