<template>
  <view class="order-page">
    <!-- 无订单提示 -->
    <view v-if="orders.length === 0" class="empty-tip">
      <image class="empty-icon" src="/static/order/empty-order.png" mode="aspectFit"></image>
      <text class="empty-text">暂无订单记录</text>
    </view>

    <!-- 订单列表 -->
    <view v-else class="order-list">
      <view v-for="(item, index) in orders" :key="index" class="order-card">
        <!-- 订单头部 -->
        <view class="order-header">
          <view class="order-date">
            <uni-icons type="calendar" size="16" color="#666"></uni-icons>
            <text>{{ item.date }}</text>
          </view>
          <view class="order-status">已完成</view>
        </view>

        <!-- 订单商品 -->
        <view class="order-items">
          <view v-for="(item1, index1) in item.foods" :key="index1" class="order-item">
            <image class="item-image" :src="transformUrl(item1.image)" mode="aspectFill"></image>
            <view class="item-info">
              <text class="item-name">{{ item1.name }}</text>
              <text class="item-desc">{{ item1.burden }}</text>
            </view>
          </view>
        </view>

        <!-- 订单底部 -->
        <view class="order-footer">
          <text class="item-count">共{{ item.num }}件商品</text>
          <button class="reorder-btn" @click="onDelete(item._id)">删除订单</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { onLoad, onUnload } from '@dcloudio/uni-app';
import { getOrder, deleteOrder } from '@/service/order';
import { transformUrl } from '@/utils/url';
import { ORDER_REFRESH_HDATA } from '@/common/bus';

const orders = ref([]);

//获取数据
const fetchData = () => {
  getOrder().then((res) => {
    orders.value = res;
  });
};

//删除订单
const onDelete = (orderId) => {
  deleteOrder(orderId).then(() => {
    fetchData();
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
</script>

<style lang="scss" scoped>
.order-page {
  padding: 20rpx;
  background-color: #f7f7f7;
  min-height: 100vh;
}

.empty-tip {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;

  .empty-icon {
    width: 200rpx;
    height: 200rpx;
    opacity: 0.6;
  }

  .empty-text {
    margin-top: 20rpx;
    font-size: 28rpx;
    color: #999;
  }
}

.order-list {
  .order-card {
    background-color: #fff;
    border-radius: 16rpx;
    margin-bottom: 24rpx;
    padding: 24rpx;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
  }

  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20rpx;
    border-bottom: 1rpx solid #f0f0f0;

    .order-date {
      display: flex;
      align-items: center;
      font-size: 26rpx;
      color: #666;

      uni-icons {
        margin-right: 8rpx;
      }
    }

    .order-status {
      font-size: 26rpx;
      color: #ee2f37;
    }
  }

  .order-items {
    padding: 20rpx 0;

    .order-item {
      display: flex;
      margin-bottom: 20rpx;

      &:last-child {
        margin-bottom: 0;
      }
    }

    .item-image {
      width: 120rpx;
      height: 120rpx;
      border-radius: 12rpx;
    }

    .item-info {
      flex: 1;
      margin-left: 20rpx;
      display: flex;
      flex-direction: column;
      justify-content: center;

      .item-name {
        font-size: 28rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 10rpx;
      }

      .item-desc {
        font-size: 24rpx;
        color: #666;
        line-height: 1.4;
      }
    }
  }

  .order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 20rpx;
    border-top: 1rpx solid #f0f0f0;

    .item-count {
      font-size: 26rpx;
      color: #666;
    }

    .reorder-btn {
      height: 60rpx;
      line-height: 60rpx;
      padding: 0 30rpx;
      border-radius: 30rpx;
      font-size: 26rpx;
      color: #ee2f37;
      background-color: #fff;
      border: 1rpx solid #ee2f37;
      margin: 0;
    }
  }
}
</style>
