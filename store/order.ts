import { defineStore } from 'pinia';

import type { MarketResponse, OrderFood } from '@/service/market_type.ts';

export const useOrderStore = defineStore('order', {
  state: () => {
    return { orderFoods: [] as OrderFood[] };
  },
  actions: {
    updateOrderFoods(market: MarketResponse[]) {
      const arr: OrderFood[] = [];
      market.forEach((o) => {
        o.foods.forEach((child) => {
          if (child.value !== 0) {
            arr.push(child);
          }
        });
      });
      this.orderFoods = arr;
    },
  },
  persist: true,
});
