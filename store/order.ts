import { defineStore } from 'pinia';

import type { Food } from '@/service/market_type.ts';

export const useOrderStore = defineStore('order', {
  state: () => {
    return { orderFoods: [] };
  },
  actions: {
    updateFoods(food: { _id: string; value: number } & Food) {
      const index = this.orderFoods.findIndex((o) => o._id === food._id);
      if (index > -1) {
        this.orderFoods.splice(index, 1);
      }
      if (food.value && food.value > 0) {
        this.orderFoods.push(food);
      }
    },
  },
});
