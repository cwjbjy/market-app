<template>
  <view class="wrapper">
    <view v-if="number !== 0" @click.stop="handleClick(-1)">
      <uni-icons type="minus-filled" size="16" color="red"></uni-icons>
    </view>
    <text v-if="number !== 0" class="num">{{ number }}</text>
    <view @click.stop="handleClick(+1)">
      <uni-icons type="plus-filled" size="16" color="red"></uni-icons>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useMarketStore } from '@/store/market';
import { useOrderStore } from '@/store/order';

const props = defineProps(['data']);

const marketStore = useMarketStore();
const orderStore = useOrderStore();
const { foods } = storeToRefs(marketStore);
const { updateFoods } = orderStore;

const number = ref(0);

const handleClick = (num) => {
  const food = foods.value.find((o) => o._id === props.data._id);
  food.value = food.value || 0;
  food.value = food.value + num;
  number.value = number.value + num;
  updateFoods(food);
};
</script>

<style lang="scss">
.wrapper {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.num {
  font-size: 28rpx;
  color: #141414;
  margin: 0 12rpx;
}
</style>
