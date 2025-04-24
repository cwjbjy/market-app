<template>
  <view class="wrapper">
    <view v-if="props.data.value !== 0" @click.stop="handleClick(-1)">
      <uni-icons type="minus-filled" size="16" color="red"></uni-icons>
    </view>
    <text v-if="props.data.value !== 0" class="num">{{ props.data.value }}</text>
    <view @click.stop="handleClick(+1)">
      <uni-icons type="plus-filled" size="16" color="red"></uni-icons>
    </view>
  </view>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useMarketStore } from '@/store/market';

const props = defineProps(['data']);

const marketStore = useMarketStore();

const { market } = storeToRefs(marketStore);

const handleClick = (num) => {
  market.value.forEach((o) => {
    o.foods.forEach((item) => {
      if (item._id === props.data._id) {
        item.value = item.value + num;
      }
    });
  });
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
