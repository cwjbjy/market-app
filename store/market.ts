import { defineStore } from 'pinia';

import type { MarketResponse, Food } from '@/service/market_type';

export const useMarketStore = defineStore('market', {
  state: () => {
    return { foods: [], categorys: [] };
  },
  actions: {
    updateFoods(market: MarketResponse[]) {
      let list: ({ _id: string } & Food)[] = [];
      const arr: { value: string; text: string }[] = [];
      market.forEach((o) => {
        arr.push({ value: o._id, text: o.name });
        if (o.foods) {
          list = list.concat(o.foods);
        }
      });
      this.foods = list;
      this.categorys = arr;
    },
  },
  persist: true,
});
