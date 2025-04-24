import { useMarketStore } from '@/store/market';
import { storeToRefs } from 'pinia';

export function useMarketFood() {
  const marketStore = useMarketStore();
  const { market } = storeToRefs(marketStore);

  /**
   * 根据foodId获取食物数据
   * @param foodId 食物ID
   * @returns 匹配的食物数据或undefined
   */
  const getFoodById = (foodId: string) => {
    if (!foodId) return undefined;

    for (const category of market.value) {
      if (category.foods) {
        const food = category.foods.find((f) => f._id === foodId);
        if (food) return food;
      }
    }
    return undefined;
  };

  const getMarket = () => {
    return market.value.map((category) => ({ value: category._id, text: category.name }));
  };

  return {
    getFoodById,
    getMarket,
  };
}
