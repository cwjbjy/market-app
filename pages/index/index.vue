<template>
  <view class="page">
    <!-- 顶部横幅 — 叠层设计 -->
    <view class="banner-wrap">
      <image class="banner" src="/static/index/banner.png" mode="aspectFill"></image>
      <view class="banner-overlay"></view>
      <view class="banner-content">
        <text class="banner-title">今日菜单</text>
        <text class="banner-sub">精选当季食材，匠心烹制</text>
      </view>
    </view>

    <!-- 模式切换 + 添加按钮 -->
    <view class="toolbar">
      <view class="toolbar-left">
        <view class="segmented">
          <view
            v-for="(item, index) in items"
            :key="index"
            class="seg-item"
            :class="{ 'seg-item--active': currentType === index }"
            @tap="onClickItem(index)"
          >
            <text class="seg-text">{{ item }}</text>
          </view>
          <view class="seg-indicator" :class="currentType === 1 ? 'seg-indicator--right' : ''"></view>
        </view>
      </view>
      <view class="toolbar-right">
        <view class="add-btn" @tap="onCreate">
          <uni-icons type="plusempty" size="14" color="#fff"></uni-icons>
          <text class="add-btn-text">添加</text>
        </view>
      </view>
    </view>

    <!-- 菜单内容 -->
    <verticalTabs :current-type="currentType" />

    <!-- 底部购物车栏 -->
    <view v-if="orderFoods.length !== 0" class="cart-bar">
      <view class="cart-bar__inner">
        <view class="cart-bar__left" @tap="menuPopup">
          <view class="cart-icon-wrap">
            <uni-badge class="cart-badge" :text="orderFoods?.length" />
            <uni-icons type="cart" size="24" color="#fff"></uni-icons>
          </view>
          <view class="cart-info">
            <text class="cart-total">共{{ orderFoods?.length }}件</text>
          </view>
        </view>
        <view class="cart-bar__action" @tap="orderClick">
          <text>去点单</text>
        </view>
      </view>
    </view>

    <!-- 购物车弹出层 -->
    <uni-popup ref="popup" background-color="#fff" :safe-area="true">
      <view class="cart-popup">
        <view class="cart-popup__header">
          <text class="cart-popup__title">已选菜品</text>
          <view class="cart-popup__clear" @tap="clickEmptyShop">
            <uni-icons type="trash" size="15" color="var(--color-text-muted)"></uni-icons>
            <text>清空</text>
          </view>
        </view>
        <scroll-view scroll-y class="cart-popup__list">
          <view v-for="(item, index) in orderFoods" :key="index" class="cart-popup__item">
            <image class="cart-popup__item-img" :src="transformUrl(item.image)" mode="aspectFill"></image>
            <view class="cart-popup__item-body">
              <text class="cart-popup__item-name">{{ item.name }}</text>
              <text class="cart-popup__item-burden">{{ item.burden }}</text>
            </view>
            <number-pick :data="item"></number-pick>
          </view>
        </scroll-view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useMarketStore } from '@/store/market';
import { useOrderStore } from '@/store/order';
import verticalTabs from './components/verticalTabs/verticalTabs.vue';
import { storeToRefs } from 'pinia';
import { transformUrl } from '@/utils/url';
import { addOrder } from '@/service/order';
import { ORDER_REFRESH_HDATA } from '@/common/bus';
import { getFood, updateFoodWithNum } from '@/service/market';
const marketStore = useMarketStore();
const orderStore = useOrderStore();
const { market } = storeToRefs(marketStore);
const { orderFoods } = storeToRefs(orderStore);
const { updateFoods } = marketStore;
const { updateOrderFoods } = orderStore;

watch(
  market,
  () => {
    updateOrderFoods(market.value);
  },
  { deep: true },
);

const items = ['点单', '编辑'];
const currentType = ref(0);
const popup = ref(null);

const onClickItem = (index) => {
  if (currentType.value !== index) {
    currentType.value = index;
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

const clickEmptyShop = () => {
  updateFoods(market.value);
  popup.value.close();
};

const orderClick = () => {
  const foodIds = orderFoods.value.map((item) => item._id);

  updateFoodWithNum({ foodIds, num: 1 }).then(() => {
    getFood().then((res) => {
      updateFoods(res);
    });
  });

  addOrder(orderFoods.value).then(() => {
    uni.$emit(ORDER_REFRESH_HDATA);
    uni.switchTab({
      url: '/pages/order/order',
    });
  });
};
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background-color: var(--color-bg);
}

/* 横幅 — 叠层视差设计 */
.banner-wrap {
  position: relative;
  height: 360rpx;
  overflow: hidden;
}
.banner {
  width: 100%;
  height: 100%;
}
.banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(44,24,16,0.15) 0%, rgba(44,24,16,0.45) 60%, rgba(44,24,16,0.7) 100%);
}
.banner-content {
  position: absolute;
  left: 40rpx;
  bottom: 36rpx;
  z-index: 2;
}
.banner-title {
  display: block;
  font-size: 44rpx;
  font-weight: 700;
  color: #fff;
  letter-spacing: 2rpx;
}
.banner-sub {
  display: block;
  font-size: 24rpx;
  color: rgba(255,255,255,0.85);
  margin-top: 8rpx;
  letter-spacing: 1rpx;
}

/* 工具栏 — 分段控制器 + 按钮 */
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 32rpx;
  background: var(--color-card);
  border-bottom: 1rpx solid var(--color-border);
}
.toolbar-left {
  display: flex;
}

/* 自定义分段控制器 */
.segmented {
  position: relative;
  display: flex;
  background: var(--color-bg-warm);
  border-radius: var(--radius-xl);
  padding: 6rpx;
}
.seg-item {
  position: relative;
  z-index: 1;
  padding: 12rpx 36rpx;
  border-radius: var(--radius-xl);
  transition: color 0.3s;
}
.seg-text {
  font-size: 26rpx;
  color: var(--color-text-muted);
  font-weight: 500;
  transition: color 0.3s;
}
.seg-item--active .seg-text {
  color: #fff;
}
.seg-indicator {
  position: absolute;
  top: 6rpx;
  left: 6rpx;
  z-index: 0;
  width: calc(50% - 6rpx);
  height: calc(100% - 12rpx);
  background: var(--color-primary);
  border-radius: var(--radius-xl);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4rpx 12rpx rgba(194, 81, 61, 0.3);
}
.seg-indicator--right {
  transform: translateX(100%);
}

/* 添加按钮 */
.add-btn {
  display: flex;
  align-items: center;
  gap: 6rpx;
  background: var(--color-primary);
  padding: 14rpx 28rpx;
  border-radius: var(--radius-xl);
  box-shadow: 0 4rpx 14rpx rgba(194, 81, 61, 0.25);
}
.add-btn-text {
  font-size: 24rpx;
  color: #fff;
  font-weight: 600;
}

/* 底部购物车栏 */
.cart-bar {
  position: fixed;
  z-index: 10;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16rpx 24rpx;
  /* #ifdef H5 */
  padding-bottom: calc(16rpx + var(--tab-bar-height));
  /* #endif */
  /* #ifdef MP-WEIXIN */
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  /* #endif */
}
.cart-bar__inner {
  display: flex;
  background: var(--color-text);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: 0 8rpx 32rpx rgba(44, 24, 16, 0.18);
}
.cart-bar__left {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 20rpx 28rpx;
  gap: 16rpx;
}
.cart-icon-wrap {
  position: relative;
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  border-radius: 50%;
}
.cart-badge {
  position: absolute;
  right: -6rpx;
  top: -6rpx;
}
.cart-info {
  display: flex;
  flex-direction: column;
}
.cart-total {
  font-size: 26rpx;
  color: #fff;
  font-weight: 600;
}
.cart-bar__action {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx 40rpx;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: #fff;
  font-size: 30rpx;
  font-weight: 700;
  letter-spacing: 1rpx;
}

/* 购物车弹出层 */
.cart-popup {
  padding: 32rpx 32rpx 0;
  padding-bottom: var(--tab-bar-height);
  max-height: 60vh;
}
.cart-popup__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}
.cart-popup__title {
  font-size: 32rpx;
  font-weight: 700;
  color: var(--color-text);
}
.cart-popup__clear {
  display: flex;
  align-items: center;
  gap: 6rpx;
  font-size: 24rpx;
  color: var(--color-text-muted);
}
.cart-popup__list {
  max-height: 50vh;
}
.cart-popup__item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  gap: 20rpx;
  border-bottom: 1rpx solid var(--color-border);
}
.cart-popup__item-img {
  width: 100rpx;
  height: 100rpx;
  border-radius: var(--radius-md);
}
.cart-popup__item-body {
  flex: 1;
}
.cart-popup__item-name {
  font-size: 28rpx;
  font-weight: 600;
  color: var(--color-text);
  display: block;
}
.cart-popup__item-burden {
  font-size: 22rpx;
  color: var(--color-text-secondary);
  margin-top: 6rpx;
  display: block;
}
</style>
