<template>
  <view class="orders">
    <!-- 空状态 -->
    <view v-if="orders.length === 0" class="orders__empty">
      <view class="orders__empty-icon">
        <uni-icons type="list" size="48" color="#B8A898"></uni-icons>
      </view>
      <text class="orders__empty-title">暂无订单</text>
      <text class="orders__empty-desc">去首页点单吧</text>
      <view class="orders__empty-btn" @tap="goHome">
        <text>去点单</text>
      </view>
    </view>

    <!-- 订单列表 -->
    <view v-else class="orders__list">
      <view v-for="(item, index) in orders" :key="index" class="order-card">
        <view class="order-card__head">
          <view class="order-card__date">
            <view class="order-card__date-dot"></view>
            <text>{{ item.date }}</text>
          </view>
          <view class="order-card__status">已完成</view>
        </view>

        <view class="order-card__items">
          <view v-for="(food, fi) in item.foods" :key="fi" class="order-card__food">
            <image class="order-card__food-img" :src="transformUrl(food.image)" mode="aspectFill"></image>
            <view class="order-card__food-body">
              <text class="order-card__food-name">{{ food.name }}</text>
              <text class="order-card__food-burden">{{ food.burden }}</text>
            </view>
          </view>
        </view>

        <view class="order-card__foot">
          <text class="order-card__total">共 {{ item.num }} 件</text>
          <view class="order-card__del" @tap="onDelete(item._id)">
            <uni-icons type="trash" size="14" color="#B8A898"></uni-icons>
            <text>删除</text>
          </view>
        </view>
      </view>
      <view class="orders__end">
        <text>最多展示50条</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { onLoad, onUnload, onPullDownRefresh } from '@dcloudio/uni-app';
import { getOrder, deleteOrder } from '@/service/order';
import { transformUrl } from '@/utils/url';
import { ORDER_REFRESH_HDATA } from '@/common/bus';

const orders = ref([]);

const fetchData = () => {
  getOrder({ skip: 0, pageSize: 50 }).then((res) => {
    orders.value = res.foods;
  });
};

const goHome = () => {
  uni.switchTab({ url: '/pages/index/index' });
};

const onDelete = (orderId) => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这个订单吗？',
    success: (res) => {
      if (res.confirm) {
        deleteOrder(orderId).then(() => {
          const findIndex = orders.value.findIndex((item) => item._id === orderId);
          if (findIndex !== -1) {
            orders.value.splice(findIndex, 1);
          }
        });
      }
    },
  });
};

onLoad(() => {
  fetchData();
  uni.$on(ORDER_REFRESH_HDATA, () => {
    fetchData();
  });
});

onUnload(() => {
  uni.$off(ORDER_REFRESH_HDATA);
});

onPullDownRefresh(() => {
  getOrder({ skip: 0, pageSize: 50 }).then((res) => {
    orders.value = res.foods;
    uni.stopPullDownRefresh();
  });
});
</script>

<style lang="scss" scoped>
.orders {
  min-height: 100vh;
  background: #FAF6F1;
  padding: 20rpx 24rpx;
  /* #ifdef H5 */
  padding-bottom: calc(20rpx + var(--tab-bar-height));
  /* #endif */
}

/* 空状态 */
.orders__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 70vh;
  gap: 12rpx;
}
.orders__empty-icon {
  width: 120rpx;
  height: 120rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #F5EDE4;
  border-radius: 50%;
  margin-bottom: 16rpx;
}
.orders__empty-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #2C1810;
}
.orders__empty-desc {
  font-size: 24rpx;
  color: #B8A898;
}
.orders__empty-btn {
  margin-top: 24rpx;
  padding: 16rpx 48rpx;
  background: #C2513D;
  border-radius: 36rpx;
}
.orders__empty-btn text {
  font-size: 26rpx;
  color: #fff;
  font-weight: 600;
}

/* 订单卡片 */
.orders__list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}
.order-card {
  background: #FFFFFF;
  border-radius: 28rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 16rpx rgba(44, 24, 16, 0.06);
}
.order-card__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 28rpx;
  background: #F5EDE4;
}
.order-card__date {
  display: flex;
  align-items: center;
  gap: 10rpx;
  font-size: 26rpx;
  color: #8B7355;
  font-weight: 500;
}
.order-card__date-dot {
  width: 10rpx;
  height: 10rpx;
  border-radius: 50%;
  background: #C2513D;
}
.order-card__status {
  font-size: 24rpx;
  color: #7D9B76;
  font-weight: 600;
  padding: 6rpx 16rpx;
  background: rgba(125, 155, 118, 0.12);
  border-radius: 20rpx;
}
.order-card__items {
  padding: 8rpx 28rpx;
}
.order-card__food {
  display: flex;
  gap: 18rpx;
  padding: 18rpx 0;
  border-bottom: 1rpx solid #EDE4D8;
}
.order-card__food:last-child {
  border-bottom: none;
}
.order-card__food-img {
  width: 110rpx;
  height: 110rpx;
  border-radius: 20rpx;
  flex-shrink: 0;
}
.order-card__food-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.order-card__food-name {
  font-size: 28rpx;
  font-weight: 600;
  color: #2C1810;
}
.order-card__food-burden {
  font-size: 22rpx;
  color: #8B7355;
  margin-top: 6rpx;
}
.order-card__foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 28rpx;
  border-top: 1rpx solid #EDE4D8;
}
.order-card__total {
  font-size: 26rpx;
  color: #8B7355;
  font-weight: 500;
}
.order-card__del {
  display: flex;
  align-items: center;
  gap: 4rpx;
  padding: 10rpx 24rpx;
  border-radius: 24rpx;
  border: 1rpx solid #EDE4D8;
  font-size: 24rpx;
  color: #B8A898;
}

.orders__end {
  text-align: center;
  padding: 32rpx 0;
  font-size: 22rpx;
  color: #B8A898;
}
</style>
