<template>
  <view>
    <uni-section title-font-size="18px" title="菜品" type="line"></uni-section>
    <view class="textContent">
      <text>{{ food.name }}</text>
    </view>
    <uni-section title-font-size="18px" title="步骤" type="line"></uni-section>
    <view class="textContent">
      <text>{{ food.describe }}</text>
    </view>
  </view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';

import { useMarketStore } from '@/store/market';
const marketStore = useMarketStore();

const { foods } = storeToRefs(marketStore);

const food = ref({});

onLoad((options) => {
  food.value = foods.value.find((o) => o._id === options.id);
});
</script>

<style lang="scss">
.textContent {
  padding: 24rpx 20rpx;
  color: #141414;
  font-size: 28rpx;
}
</style>
