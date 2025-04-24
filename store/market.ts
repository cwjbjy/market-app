import { defineStore } from 'pinia';

import type { MarketResponse } from '@/service/market_type.ts';

export const useMarketStore = defineStore('market', {
  state: () => {
    return { market: [] as MarketResponse[] };
  },
  actions: {
    updateFoods(market: MarketResponse[]) {
      market.forEach((o) => {
        o.foods.forEach((child) => {
          child.value = 0;
        });
      });
      this.market = market;
    },
  },
  persist: true,
});
