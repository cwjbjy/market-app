import type { MarketResponse, Food } from '@/service/market_type.ts';

export const getFood = (market: MarketResponse[], foodId: string) => {
  let foods: ({ _id: string; value: number } & Food)[] = [];
  market.forEach((o) => {
    if (o.foods) {
      foods = foods.concat(o.foods);
    }
  });
  const food = foods.find((o) => o._id === foodId);
  return food;
};
