import { defineStore } from 'pinia';

export const useMarketStore = defineStore('market', {
	state: () => {
		return { foods: [] };
	},
	actions: {
		updateFoods(market) {
			let list = [];
			market.forEach((o) => {
				if (o.foods) {
					list = list.concat(o.foods);
				}
			});
			this.foods = list;
		}
	},
	persist: true
});
