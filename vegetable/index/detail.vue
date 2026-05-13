<template>
  <view class="detail">
    <!-- 顶部大图 -->
    <view class="detail__hero">
      <image class="detail__hero-img" :src="transformUrl(food.image)" mode="aspectFill"></image>
      <view class="detail__hero-overlay"></view>
      <view class="detail__back" @tap="goBack">
        <uni-icons type="back" size="20" color="#fff"></uni-icons>
      </view>
    </view>

    <!-- 菜品名称浮层 -->
    <view class="detail__header">
      <view class="detail__name-card">
        <text class="detail__name">{{ food.name }}</text>
        <view class="detail__divider"></view>
        <view class="detail__meta">
          <view class="detail__meta-item">
            <uni-icons type="list" size="14" color="var(--color-primary)"></uni-icons>
            <text>时令精选</text>
          </view>
          <view class="detail__meta-item">
            <uni-icons type="star-filled" size="14" color="var(--color-accent)"></uni-icons>
            <text>推荐菜</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 食材与步骤 -->
    <view class="detail__body">
      <!-- 配料 -->
      <view class="detail__card">
        <view class="detail__card-header">
          <view class="detail__card-icon detail__card-icon--accent">
            <uni-icons type="list" size="16" color="#fff"></uni-icons>
          </view>
          <text class="detail__card-title">食材配料</text>
        </view>
        <view class="detail__tags">
          <text
            v-for="(tag, ti) in burdenTags"
            :key="ti"
            class="detail__tag"
          >{{ tag }}</text>
        </view>
      </view>

      <!-- 制作步骤 -->
      <view class="detail__card">
        <view class="detail__card-header">
          <view class="detail__card-icon detail__card-icon--primary">
            <uni-icons type="compose" size="16" color="#fff"></uni-icons>
          </view>
          <text class="detail__card-title">制作步骤</text>
        </view>
        <view class="detail__steps">
          <text class="detail__steps-text">{{ food.describe }}</text>
        </view>
      </view>
    </view>

    <!-- 底部编辑按钮 -->
    <view class="detail__action-bar">
      <view class="detail__action-btn" @click="onAmend(info.categoryId, info.foodId)">
        <uni-icons type="compose" size="18" color="#fff"></uni-icons>
        <text>编辑菜谱</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app';
import { ref, reactive, computed } from 'vue';
import { useMarketFood } from './hooks/useMarketFood';
import { transformUrl } from '@/utils/url';

const { getFoodById } = useMarketFood();

const food = ref({});
const info = reactive({ categoryId: '', foodId: '' });

const burdenTags = computed(() => {
  const burden = food.value?.burden || '';
  return burden.split(/[,，、\s]+/).filter(Boolean);
});

const goBack = () => {
  uni.navigateBack();
};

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
.detail {
  min-height: 100vh;
  background: var(--color-bg);
  padding-bottom: 140rpx;
}

/* 顶部大图 */
.detail__hero {
  position: relative;
  height: 520rpx;
  overflow: hidden;
}
.detail__hero-img {
  width: 100%;
  height: 100%;
}
.detail__hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(44,24,16,0.1) 0%, rgba(44,24,16,0.35) 50%, rgba(44,24,16,0.7) 100%);
}
.detail__back {
  position: absolute;
  top: 60rpx;
  left: 28rpx;
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.2);
  border-radius: 50%;
  backdrop-filter: blur(8rpx);
}

/* 名称浮层 */
.detail__header {
  margin: -56rpx 28rpx 0;
  position: relative;
  z-index: 2;
}
.detail__name-card {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: 32rpx;
  box-shadow: 0 8rpx 32rpx var(--color-shadow-md);
}
.detail__name {
  display: block;
  font-size: 40rpx;
  font-weight: 800;
  color: var(--color-text);
  text-align: center;
}
.detail__divider {
  width: 60rpx;
  height: 4rpx;
  background: var(--color-primary);
  border-radius: 2rpx;
  margin: 20rpx auto;
}
.detail__meta {
  display: flex;
  justify-content: center;
  gap: 40rpx;
}
.detail__meta-item {
  display: flex;
  align-items: center;
  gap: 6rpx;
  font-size: 22rpx;
  color: var(--color-text-secondary);
}

/* 内容卡片 */
.detail__body {
  padding: 24rpx 28rpx;
}
.detail__card {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: 28rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx var(--color-shadow);
}
.detail__card-header {
  display: flex;
  align-items: center;
  gap: 14rpx;
  margin-bottom: 20rpx;
}
.detail__card-icon {
  width: 44rpx;
  height: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
}
.detail__card-icon--primary {
  background: var(--color-primary);
}
.detail__card-icon--accent {
  background: var(--color-accent);
}
.detail__card-title {
  font-size: 30rpx;
  font-weight: 700;
  color: var(--color-text);
}

/* 配料标签 */
.detail__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 14rpx;
}
.detail__tag {
  padding: 10rpx 24rpx;
  background: var(--color-bg-warm);
  border-radius: 24rpx;
  font-size: 24rpx;
  color: var(--color-text-secondary);
  border: 1rpx solid var(--color-border);
}

/* 步骤文本 */
.detail__steps-text {
  font-size: 28rpx;
  color: var(--color-text-secondary);
  line-height: 1.9;
  white-space: pre-line;
}

/* 底部操作栏 */
.detail__action-bar {
  position: fixed;
  z-index: 5;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20rpx 28rpx;
  /* #ifdef H5 */
  padding-bottom: calc(20rpx + var(--tab-bar-height));
  /* #endif */
  background: linear-gradient(0deg, var(--color-card) 80%, transparent);
}
.detail__action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  height: 88rpx;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border-radius: var(--radius-xl);
  color: #fff;
  font-size: 30rpx;
  font-weight: 700;
  box-shadow: 0 6rpx 24rpx rgba(194, 81, 61, 0.35);
}
</style>
