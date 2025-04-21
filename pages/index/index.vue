<template>
  <view>
    <image style="height: 300rpx; width: 100%; flex-shrink: 0" mode="aspectFill" src="/static/index/banner.png"></image>
    <!-- 头部 -->
    <view class="header">
      <view class="left">
        <uni-segmented-control
          :current="currentType"
          :values="items"
          style-type="text"
          active-color="#007aff"
          @click-item="onClickItem"
        />
      </view>
      <view class="right">
        <button type="primary" plain="true" size="mini" style="font-size: 12px; line-height: 1.6" @click="onCreate">
          添加菜谱
        </button>
      </view>
    </view>
    <verticalTabs :current-type="currentType" />
  </view>
</template>

<script setup>
import { ref } from 'vue';

import verticalTabs from './components/verticalTabs/verticalTabs.vue';
const items = ['点单', '编辑'];
const currentType = ref(0);

const onClickItem = (e) => {
  if (currentType.value !== e.currentIndex) {
    currentType.value = e.currentIndex;
  }
};

const onCreate = () => {
  uni.navigateTo({
    url: '/vegetable/index/create',
  });
};
</script>

<style lang="scss" scoped>
.header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2rpx solid #ccc;
  margin-bottom: 4rpx;
  .left {
    padding: 0 30rpx;
    width: 180rpx;
  }
  .right {
    display: flex;
    padding-right: 32rpx;
  }
}
</style>
