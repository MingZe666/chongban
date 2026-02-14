import { request } from '../../services/http';

export type FeedingRecommendation = {
  der: number;
  mealCount: number;
  perMealGrams: number[];
  dailyTotalGram: number;
};

export async function calculateFeedingRecommendation(
  token: string,
  petId: string,
  body: {
    activityLevel?: 'low' | 'normal' | 'high';
    neutered?: boolean;
    mealCount?: 2 | 3;
    mode?: 'commercial' | 'homemade';
  },
) {
  return request<FeedingRecommendation>(`/smart-feeding/${petId}/calories/calculate`, {
    method: 'POST',
    token,
    body,
  });
}
