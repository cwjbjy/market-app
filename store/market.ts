import { defineStore } from 'pinia';

export const useMarketStore = defineStore('market', {
	state: () => {
		return { foods: [],categorys:[] };
	},
	actions: {
		updateFoods(market) {
			let list = [];
			const arr = [];
			market.forEach((o) => {
				arr.push({value:o._id,text:o.name})
				if (o.foods) {
					list = list.concat(o.foods);
				}
			});
			this.foods = list;
			this.categorys = arr;
		}
	},
	persist: true
});
