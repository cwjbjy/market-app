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
    <!-- 头部 -->
    <verticalTabs :current-type="currentType" />
    <!-- 底部-->
    <view v-if="orderFoods && orderFoods.length !== 0" class="u-bottom">
      <view class="u-bottom__wrap">
        <view class="u-bottom__bags">
          <uni-badge class="uni-badge-left-margin" :text="orderFoods?.length" />
          <uni-icons type="cart" size="26" color="red"></uni-icons>
        </view>
        <view class="u-bottom__nums">共{{ orderFoods?.length }}件商品</view>
      </view>
      <view class="u-bottom__place"> 去点单 </view>
    </view>
    <!-- 底部 -->
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { useOrderStore } from '@/store/order';
import verticalTabs from './components/verticalTabs/verticalTabs.vue';
import { storeToRefs } from 'pinia';
const orderStore = useOrderStore();
const { orderFoods } = storeToRefs(orderStore);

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
.u-bottom {
  position: fixed;
  z-index: 7777;
  /* #ifdef MP-WEIXIN */
  bottom: 30rpx;
  /* #endif */
  /* #ifdef H5 */
  bottom: 130rpx;
  /* #endif */
  width: 92%;
  left: 0;
  right: 0;
  margin: 0 auto;
  display: flex;
  box-shadow: 2px 0px 8px 0px rgba(200, 201, 204, 0.75);
  border-radius: 14rpx;
  background-color: white;

  .uni-badge-left-margin {
    transform: translate(72rpx, -20rpx);
  }

  &__bags {
    position: relative;
    padding-right: 24rpx;
    // display: flex;
    // flex-direction: column;
    // justify-content: space-around;
    // border: 1px solid #f00;
  }

  &__price {
    font-weight: bold;
    font-size: 40rpx;
    margin-left: 20rpx;

    text {
      font-size: 24rpx;
    }
  }

  &__nums {
    border-left: 1px solid #303133;
    font-size: 24rpx;
    margin-left: 20rpx;
    padding-left: 20rpx;
    font-weight: bold;
  }

  &__wrap,
  &__place {
    display: flex;
    color: #303133;
  }

  &__wrap {
    width: 70%;
    padding: 20rpx 0 20rpx 30rpx;
    align-items: center;
  }

  &__place {
    background-color: #ee2f37;
    width: 30%;
    text-align: center;
    flex-direction: column;
    justify-content: center;
    font-size: 32rpx;
    font-weight: bold;
    color: white;
    border-top-right-radius: 14rpx;
    border-bottom-right-radius: 14rpx;
  }
}
</style>
