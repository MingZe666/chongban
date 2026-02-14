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
import { SmartFeedingService } from './smart-feeding.service';

@Controller('smart-feeding')
@UseGuards(JwtAuthGuard)
export class SmartFeedingController {
  constructor(private readonly smartFeedingService: SmartFeedingService) {}

  @Post(':petId/calories/calculate')
  calculate(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body()
    body?: {
      activityLevel?: 'low' | 'normal' | 'high';
      neutered?: boolean;
      mealCount?: 2 | 3;
      foodKcalPer100g?: number;
      mode?: 'commercial' | 'homemade';
    },
  ) {
    return this.smartFeedingService.calculateDailyCalories(petId, req.user.userId, body);
  }

  @Get(':petId/plans')
  listPlans(@Param('petId') petId: string, @Request() req: any) {
    return this.smartFeedingService.listFeedingPlans(petId, req.user.userId);
  }

  @Post(':petId/plans')
  createPlan(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body()
    body: {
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
    return this.smartFeedingService.createFeedingPlan(petId, req.user.userId, body);
  }

  @Patch('plans/:id')
  updatePlan(
    @Param('id') id: string,
    @Request() req: any,
    @Body()
    body: {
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
    return this.smartFeedingService.updateFeedingPlan(id, req.user.userId, body);
  }

  @Delete('plans/:id')
  deletePlan(@Param('id') id: string, @Request() req: any) {
    return this.smartFeedingService.deleteFeedingPlan(id, req.user.userId);
  }

  @Get(':petId/meals')
  listMeals(
    @Param('petId') petId: string,
    @Request() req: any,
    @Query('date') date?: string,
  ) {
    return this.smartFeedingService.listMealRecords(petId, req.user.userId, date);
  }

  @Post(':petId/meals')
  createMeal(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body()
    body: {
      foodId?: string;
      name: string;
      amountGram: number;
      kcal: number;
      isSnack?: boolean;
      eatenAt: string;
      note?: string;
    },
  ) {
    return this.smartFeedingService.createMealRecord(petId, req.user.userId, body);
  }

  @Patch('meals/:id')
  updateMeal(
    @Param('id') id: string,
    @Request() req: any,
    @Body()
    body: {
      name?: string;
      amountGram?: number;
      kcal?: number;
      isSnack?: boolean;
      eatenAt?: string;
      note?: string;
    },
  ) {
    return this.smartFeedingService.updateMealRecord(id, req.user.userId, body);
  }

  @Delete('meals/:id')
  deleteMeal(@Param('id') id: string, @Request() req: any) {
    return this.smartFeedingService.deleteMealRecord(id, req.user.userId);
  }

  @Get(':petId/meals/summary')
  getMealSummary(
    @Param('petId') petId: string,
    @Request() req: any,
    @Query('date') date: string,
  ) {
    return this.smartFeedingService.getMealSummary(petId, req.user.userId, date);
  }

  @Get('foods/barcode/:barcode')
  barcode(@Param('barcode') barcode: string) {
    return this.smartFeedingService.lookupFoodByBarcode(barcode);
  }

  @Get(':petId/water-intakes')
  listWaterIntakes(
    @Param('petId') petId: string,
    @Request() req: any,
    @Query('date') date?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.smartFeedingService.listWaterIntakes(petId, req.user.userId, {
      date,
      startDate,
      endDate,
    });
  }

  @Post(':petId/water-intakes')
  createWaterIntake(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body() body: { amountMl: number; source: string; recordedAt: string; note?: string },
  ) {
    return this.smartFeedingService.createWaterIntake(petId, req.user.userId, body);
  }

  @Delete('water-intakes/:id')
  deleteWaterIntake(@Param('id') id: string, @Request() req: any) {
    return this.smartFeedingService.deleteWaterIntake(id, req.user.userId);
  }

  @Get(':petId/allergies')
  listAllergies(@Param('petId') petId: string, @Request() req: any) {
    return this.smartFeedingService.listAllergies(petId, req.user.userId);
  }

  @Post(':petId/allergies')
  addAllergy(
    @Param('petId') petId: string,
    @Request() req: any,
    @Body() body: { ingredient: string; severity?: string; note?: string },
  ) {
    return this.smartFeedingService.addAllergy(petId, req.user.userId, body);
  }
}
