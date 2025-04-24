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
    <!-- 菜单 -->
    <verticalTabs :current-type="currentType" />
    <!-- 菜单 -->
    <!-- 底部-->
    <view v-if="orderFoods.length !== 0" class="u-bottom" @click="menuPopup">
      <view class="u-bottom__wrap">
        <view class="u-bottom__bags">
          <uni-badge class="badge" :text="orderFoods?.length" />
          <uni-icons type="cart" size="26" color="red"></uni-icons>
        </view>
        <view class="u-bottom__nums">共{{ orderFoods?.length }}件商品</view>
      </view>
      <view class="u-bottom__place"> 去点单 </view>
    </view>
    <!-- 底部 -->
    <uni-popup ref="popup" background-color="#fff" :safe-area="true">
      <view class="popup-wrap">
        <!-- clearshoppingCar -->
        <view class="emptyShop" @click="clickEmptyShop">
          <uni-icons type="trash" size="16"></uni-icons>清空购物车
        </view>
        <!-- <u-gap height="80"></u-gap> -->
        <!-- menulist -->
        <view v-for="(item, index) in orderFoods" :key="index" class="class-item-box">
          <image class="item-menu-images" :src="transformUrl(item.image)" mode="aspectFill"></image>
          <view class="item-menu-name">
            <text class="item-menu-name__name">{{ item.name }}</text>
            <view class="item-menu-name__desc"> 配料：{{ item.burden }} </view>
            <number-pick :data="item"></number-pick>
          </view>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useMarketStore } from '@/store/market';
import verticalTabs from './components/verticalTabs.vue';
import { storeToRefs } from 'pinia';
import { transformUrl } from '@/utils/url';

const marketStore = useMarketStore();
const { market } = storeToRefs(marketStore);

const orderFoods = computed(() => {
  const arr = [];
  market.value.forEach((o) => {
    o.foods.forEach((child) => {
      if (child.value !== 0) {
        arr.push(child);
      }
    });
  });
  return arr;
});

const items = ['点单', '编辑'];
const currentType = ref(0);
const popup = ref(null);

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

const menuPopup = () => {
  if (orderFoods.value.length !== 0) {
    popup.value.open('bottom');
  }
};

const clickEmptyShop = () => {};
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
  z-index: 2;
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

  &__bags {
    position: relative;
    .badge {
      position: absolute;
      right: -20rpx;
      top: -8rpx;
    }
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
.popup-wrap {
  margin: 20rpx 30rpx 0 30rpx;
  padding-bottom: var(--tab-bar-height);
}
.class-item-box {
  display: flex;
  padding: 20rpx;
}
.item-menu-images {
  width: 30%;
  height: 130rpx;
  border-radius: 20rpx;
}
.item-menu-name {
  display: flex;
  flex-direction: column;
  margin-left: 20rpx;
  width: 100%;
  height: 160rpx;

  .item-menu-name__name {
    font-weight: bold;
    font-size: 30rpx;
  }

  .item-menu-name__desc {
    margin-top: 12rpx;
    font-size: 20rpx;
    color: #909399;
    flex: 1;
  }
}

.emptyShop {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  font-size: 24rpx;
}
</style>
