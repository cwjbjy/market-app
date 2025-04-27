<template>
  <view class="detail-container">
    <!-- 菜品图片 -->
    <view class="food-image-container">
      <image class="food-image" :src="transformUrl(food.image)" mode="aspectFill"></image>
    </view>

    <!-- 菜品信息 -->
    <view class="food-info">
      <view class="food-name">{{ food.name }}</view>

      <!-- 配料 -->
      <view class="section">
        <view class="section-title">
          <uni-icons type="list" size="18" color="#ee2f37"></uni-icons>
          <text class="title-text">配料</text>
        </view>
        <view class="section-content burden-content">
          <text>{{ food.burden }}</text>
        </view>
      </view>

      <!-- 步骤 -->
      <view class="section">
        <view class="section-title">
          <uni-icons type="list" size="18" color="#ee2f37"></uni-icons>
          <text class="title-text">制作步骤</text>
        </view>
        <view class="section-content steps-content">
          <text>{{ food.describe }}</text>
        </view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-buttons">
      <button class="edit-btn" @click="onAmend(info.categoryId, info.foodId)">
        <uni-icons type="compose" size="16" color="#fff"></uni-icons>
        <text>编辑菜谱</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app';
import { ref, reactive } from 'vue';
import { useMarketFood } from './hooks/useMarketFood';
import { transformUrl } from '@/utils/url';

const { getFoodById } = useMarketFood();

const food = ref({});
const info = reactive({ categoryId: '', foodId: '' });

const onAmend = (categoryId, foodId) => {
  uni.navigateTo({
    url: `/vegetable/index/create?categoryId=${categoryId}&foodId=${foodId}`,
  });
};

onLoad((options) => {
  food.value = getFoodById(options.foodId);
  info.categoryId = options.categoryId;
  info.foodId = options.foodId;
});
</script>

<style lang="scss" scoped>
.detail-container {
  background-color: #f8f8f8;
  min-height: 100vh;
  padding-bottom: 120rpx;
}

.food-image-container {
  width: 100%;
  height: 500rpx;
  overflow: hidden;
  position: relative;

  .food-image {
    width: 100%;
    height: 100%;
  }
}

.food-info {
  padding: 0 32rpx;
  margin-top: -40rpx;
  position: relative;
  z-index: 2;

  .food-name {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 24rpx;
    margin-bottom: 32rpx;
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    text-align: center;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  }
}

.section {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);

  &-title {
    display: flex;
    align-items: center;
    margin-bottom: 24rpx;
    padding-bottom: 16rpx;
    border-bottom: 1rpx solid #f0f0f0;

    .title-text {
      margin-left: 12rpx;
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
  }

  &-content {
    font-size: 28rpx;
    color: #666;
    line-height: 1.6;
  }

  .burden-content {
    color: #ee2f37;
    font-weight: 500;
  }

  .steps-content {
    white-space: pre-line;
  }
}

.action-buttons {
  position: fixed;
  z-index: 2;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24rpx;
  background-color: #fff;
  box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.05);

  .edit-btn {
    background-color: #ee2f37;
    color: #fff;
    border-radius: 50rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 80rpx;

    text {
      margin-left: 8rpx;
    }
  }
}
</style>
