<template>
  <view class="container">
    <uni-section title-font-size="16px" title="菜品" type="line"></uni-section>
    <view class="textContent">
      <text>{{ food.name }}</text>
    </view>
    <uni-section title-font-size="16px" title="配料" type="line"></uni-section>
    <view class="textContent">
      <text>{{ food.burden }}</text>
    </view>
    <uni-section title-font-size="16px" title="步骤" type="line"></uni-section>
    <view class="textContent">
      <text>{{ food.describe }}</text>
    </view>
    <button type="primary" class="btn" @click="onAmend(info.categoryId, info.foodId)">编辑</button>
  </view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app';
import { storeToRefs } from 'pinia';
import { ref, reactive } from 'vue';

import { useMarketStore } from '@/store/market';
const marketStore = useMarketStore();

const { market } = storeToRefs(marketStore);

const food = ref({});
const info = reactive({ categoryId: '', foodId: '' });

//修改
const onAmend = (categoryId, foodId) => {
  uni.navigateTo({
    url: `/vegetable/index/create?categoryId=${categoryId}&foodId=${foodId}`,
  });
};

onLoad((options) => {
  let foods = [];
  market.value.forEach((o) => {
    if (o.foods) {
      foods = foods.concat(o.foods);
    }
  });
  food.value = foods.find((o) => o._id === options.foodId);
  info.categoryId = options.categoryId;
  info.foodId = options.foodId;
});
</script>

<style lang="scss" scoped>
.container {
  padding: 32rpx;
  padding-top: 0;
}

.textContent {
  padding: 24rpx 20rpx;
  color: #141414;
  font-size: 28rpx;
}

:deep(.uni-section-header__decoration) {
  height: 32rpx !important;
  position: relative;
  top: 2rpx;
}

:deep(.uni-section-header) {
  padding-left: 0 !important;
}

.btn {
  margin-top: 32rpx;
}
</style>
