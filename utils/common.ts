import type { MarketResponse, Food } from '@/service/market_type.ts';

// 根据foodId获取食物数据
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

// 获取当前日期格式化为YYYY-MM-DD HH:mm:ss
export const getCurrentDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};
