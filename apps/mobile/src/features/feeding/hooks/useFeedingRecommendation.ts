import { useState } from 'react';
import { calculateFeedingRecommendation } from '../api';

type RecommendationMode = 'commercial' | 'homemade';

type GenerateRecommendationParams = {
  mealCount: 2 | 3;
  mode: RecommendationMode;
};

export function useFeedingRecommendation(token: string, petId: string) {
  const [loading, setLoading] = useState(false);

  const generateRecommendation = async ({ mealCount, mode }: GenerateRecommendationParams) => {
    setLoading(true);
    try {
      const data = await calculateFeedingRecommendation(token, petId, {
        activityLevel: 'normal',
        neutered: true,
        mealCount,
        mode,
      });

      const dailyKcal = Number(data.der);
      let recommendation = '';

      if (mode === 'commercial') {
        const kcalPer100g = 360;
        const grams = (dailyKcal / kcalPer100g) * 100;
        recommendation = `商业宠粮推荐：约 ${grams.toFixed(0)}g/天（按 ${kcalPer100g}kcal/100g 估算）`;
      } else {
        const redKcal = dailyKcal * 0.4;
        const whiteKcal = dailyKcal * 0.3;
        const vegKcal = dailyKcal * 0.2;
        const carbKcal = dailyKcal * 0.1;

        const redGram = (redKcal / 250) * 100;
        const whiteGram = (whiteKcal / 165) * 100;
        const vegGram = (vegKcal / 35) * 100;
        const carbGram = (carbKcal / 130) * 100;

        recommendation =
          `自制菜单推荐：红肉 ${redGram.toFixed(0)}g + 白肉 ${whiteGram.toFixed(0)}g + ` +
          `蔬菜 ${vegGram.toFixed(0)}g + 主食 ${carbGram.toFixed(0)}g/天`;
      }

      return {
        der: dailyKcal,
        perMealGrams: data.perMealGrams || [],
        recommendation,
        dailyTotalGram: data.dailyTotalGram,
        mealCount: data.mealCount,
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    generateRecommendation,
  };
}
