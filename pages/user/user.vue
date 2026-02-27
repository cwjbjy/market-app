<template>
  <view class="user-container">
    <!-- Header Section with Gradient & Glassmorphism -->
    <view class="header-card">
      <view class="header-bg"></view>
      <view class="user-info">
        <view class="avatar-wrapper">
          <image class="avatar" src="/static/user/avatar.png" mode="aspectFill"></image>
          <view class="avatar-badge">
            <uni-icons type="checkmarkempty" size="12" color="#fff"></uni-icons>
          </view>
        </view>
        <view class="text-info">
          <text class="username">至尊美食家</text>
          <view class="user-tag">
            <uni-icons type="vip" size="14" color="#FFD700"></uni-icons>
            <text class="tag-text">黄金会员</text>
          </view>
        </view>
        <view class="edit-profile" @click="onEdit">
          <uni-icons type="compose" size="20" color="#fff"></uni-icons>
        </view>
      </view>

      <!-- Stats Grid -->
      <view class="stats-container">
        <view v-for="(stat, index) in stats" :key="index" class="stat-item" @click="onStat(stat.label)">
          <text class="stat-value">{{ stat.value }}</text>
          <text class="stat-label">{{ stat.label }}</text>
        </view>
      </view>
    </view>

    <!-- Main Menu List -->
    <view class="menu-list">
      <view
        v-for="(item, index) in menuItems"
        :key="index"
        class="menu-item"
        hover-class="menu-item--hover"
        @click="onMenuClick(item)"
      >
        <view class="menu-item-left">
          <view class="icon-box" :style="{ backgroundColor: item.color + '20' }">
            <uni-icons :type="item.icon" size="20" :color="item.iconColor || item.color"></uni-icons>
          </view>
          <text class="menu-text">{{ item.title }}</text>
        </view>
        <view class="menu-item-right">
          <text v-if="item.extra" class="extra-text">{{ item.extra }}</text>
          <uni-icons type="right" size="14" color="#C0C4CC"></uni-icons>
        </view>
      </view>
    </view>

    <!-- Logout Button -->
    <view class="logout-btn-wrap">
      <button class="logout-btn" @click="onLogout">退出登录</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';

const stats = ref([
  { label: '订单', value: '12' },
  { label: '收藏', value: '85' },
  { label: '优惠券', value: '3' },
  { label: '积分', value: '1250' },
]);

const menuItems = ref([
  { title: '个人资料', icon: 'person', color: '#409EFF', extra: '90% 完善度' },
  { title: '地址管理', icon: 'location', color: '#67C23A' },
  { title: '我的评价', icon: 'chat', color: '#E6A23C' },
  { title: '隐私设置', icon: 'locked', color: '#909399' },
  { title: '帮助中心', icon: 'help', color: '#F56C6C' },
]);

const onEdit = () => {
  uni.showToast({ title: '编辑资料功能待开发', icon: 'none' });
};

const onStat = (label) => {
  uni.showToast({ title: `点击了${label}`, icon: 'none' });
};

const onMenuClick = (item) => {
  uni.showToast({ title: `进入${item.title}`, icon: 'none' });
};

const onLogout = () => {
  uni.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '已安全退出', icon: 'success' });
      }
    },
  });
};
</script>

<style lang="scss" scoped>
.user-container {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding: 30rpx;
  box-sizing: border-box;
}

.header-card {
  position: relative;
  height: 400rpx;
  background: linear-gradient(135deg, #ee2f37 0%, #ff6b6b 100%);
  border-radius: 40rpx;
  padding: 40rpx;
  box-shadow: 0 20rpx 40rpx rgba(238, 47, 55, 0.2);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  margin-bottom: 40rpx;

  &::after {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 400rpx;
    height: 400rpx;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
  }
}

.user-info {
  display: flex;
  align-items: center;
  z-index: 1;

  .avatar-wrapper {
    position: relative;
    .avatar {
      width: 120rpx;
      height: 120rpx;
      border-radius: 60rpx;
      border: 4rpx solid rgba(255, 255, 255, 0.8);
      box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.1);
    }
    .avatar-badge {
      position: absolute;
      right: 0;
      bottom: 0;
      background-color: #67c23a;
      width: 32rpx;
      height: 32rpx;
      border-radius: 16rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 4rpx solid #ee2f37;
    }
  }

  .text-info {
    margin-left: 20rpx;
    flex: 1;

    .username {
      font-size: 36rpx;
      font-weight: bold;
      color: #ffffff;
      margin-bottom: 8rpx;
      display: block;
    }

    .user-tag {
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      padding: 4rpx 16rpx;
      border-radius: 20rpx;
      display: inline-flex;
      align-items: center;

      .tag-text {
        font-size: 20rpx;
        color: #ffd700;
        margin-left: 4rpx;
        font-weight: 500;
      }
    }
  }

  .edit-profile {
    padding: 10rpx;
  }
}

.stats-container {
  display: flex;
  justify-content: space-around;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(15px);
  border-radius: 30rpx;
  padding: 24rpx 0;
  z-index: 1;
  border: 1rpx solid rgba(255, 255, 255, 0.2);

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;

    .stat-value {
      font-size: 32rpx;
      font-weight: bold;
      color: #ffffff;
      margin-bottom: 4rpx;
    }

    .stat-label {
      font-size: 22rpx;
      color: rgba(255, 255, 255, 0.8);
    }
  }
}

.menu-list {
  background-color: #ffffff;
  border-radius: 40rpx;
  padding: 10rpx 0;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.05);
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 40rpx;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 120rpx;
    right: 40rpx;
    height: 1rpx;
    background-color: #f0f0f0;
  }

  &:last-child::after {
    display: none;
  }

  &--hover {
    background-color: #f9f9f9;
  }

  .menu-item-left {
    display: flex;
    align-items: center;

    .icon-box {
      width: 80rpx;
      height: 80rpx;
      border-radius: 24rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 20rpx;
    }

    .menu-text {
      font-size: 28rpx;
      color: #303133;
      font-weight: 500;
    }
  }

  .menu-item-right {
    display: flex;
    align-items: center;

    .extra-text {
      font-size: 24rpx;
      color: #909399;
      margin-right: 12rpx;
    }
  }
}

.logout-btn-wrap {
  margin-top: 60rpx;
  padding: 0 40rpx;

  .logout-btn {
    height: 90rpx;
    background-color: #ffffff;
    color: #ee2f37;
    border-radius: 45rpx;
    font-size: 30rpx;
    font-weight: bold;
    border: none;
    box-shadow: 0 8rpx 20rpx rgba(238, 47, 55, 0.1);

    &::after {
      border: none;
    }

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
