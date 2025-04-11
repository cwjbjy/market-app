<template>
  <view class="container">
    <!-- 左侧菜单 -->
    <scroll-view class="u-tab-view" scroll-y>
      <view
        v-for="(item, index) in tabbar"
        :key="index"
        class="u-tab-item"
        :class="[current == index ? 'u-tab-item-active' : '']"
        :data-current="index"
        @tap.stop="swichMenu(index)"
      >
        <image :src="item.image" class="menuimg"></image>
        <text class="tabMenu-name">{{ item.name }}</text>
      </view>
    </scroll-view>
    <!-- 右侧内容 -->
    <scroll-view
      scroll-y
      class="right-box"
      :show-scrollbar="false"
      :scroll-with-animation="true"
      :scroll-into-view="`content-${current}`"
      @scroll="handleScroll"
    >
      <view class="page-view" v-for="(item, index) in tabbar" :key="index">
        <view class="item-title" :id="`content-${index}`">
          <text>{{ item.name }}</text>
        </view>
        <view class="class-item">
          <view class="class-item-box" v-for="(item1, index1) in item.foods" :key="index1">
            <image class="item-menu-image" :src="item1.icon" mode="aspectFill"></image>
            <view class="item-menu-name">
              <text class="item-menu-name__name">{{ item1.name }}</text>
              <view class="item-menu-name__desc u-line-2">
                {{ item1.desc }}
              </view>
            </view>
          </view>
        </view>
      </view>
      <view class="bottom">
        <text>已经到底啦~</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance } from "vue";
import menuList from "@/common/menu.js";
const instance = getCurrentInstance();
// 响应式状态
const tabbar = ref(menuList);
const current = ref(0);

// 处理菜单点击
const swichMenu = (index) => {
  if (index == current.value) return;
  current.value = index;
};

const handleScroll = (event) => {
  const scrollTop = event.detail.scrollTop;
};

onMounted(() => {
  console.log("挂载");
  // const query = uni.createSelectorQuery().in(instance.proxy);
  // query
  //   .select(".container")
  //   .boundingClientRect((data) => {
	// 	console.log('data',data)
  //   //   console.log("得到布局位置信息" + JSON.stringify(data));
  //   //   console.log("节点离页面顶部的距离为" + data.top);
  //   })
  //   .exec();
  // query
  //   .selectAll(".item-title")
  //   .boundingClientRect((data) => {
	// 	console.log('data',data)
  //   //   console.log("得到布局位置信息" + JSON.stringify(data));
  //   //   console.log("节点离页面顶部的距离为" + data.top);
  //   })
  //   .exec();
});
</script>

<style lang="scss" scoped>
.container {
  display: flex;
  overflow: hidden;
  /* #ifdef H5 */
  height: calc(100vh - 480rpx - var(--tab-bar-height));
  /* #endif */

  /* #ifdef MP-WEIXIN */
  height: calc(100vh - 472rpx);
  /* #endif */
}

.u-tab-view {
  width: 160rpx;
  height: 100%;
  background-color: #ffffff;
}

.tabMenu-name {
  text-align: center;
  padding: 0 10rpx;
}

.u-tab-item {
  height: 160rpx;
  background: #ffffff;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 22rpx;
  font-weight: 600;
  color: #8d9699;
  font-weight: 400;
  line-height: 1;
}

.u-tab-item-active {
  position: relative;
  color: #ee2f37;
  font-size: 22rpx;
  font-weight: 600;
  background: #fafafa;
}

.u-tab-item-active::before {
  content: "";
  position: absolute;
  border-left: 2px solid #ee2f37;
  height: 160rpx;
  left: 0;
  top: 0;
}

.menuimg {
  margin-bottom: 10rpx;
  width: 60rpx;
  height: 60rpx;
}

.item-title {
  font-size: 22rpx;
  color: #141414;
  font-weight: bold;
  padding: 16rpx 16rpx 0 16rpx;
}

.page-view {
  padding: 16rpx;
  padding-bottom: 0;
}

.right-box {
  background-color: #fafafa;

  &__swiper {
    margin: 0 30rpx;
  }
}

.class-item {
  padding: 16rpx;
  border-radius: 8rpx;
}

.class-item-box {
  display: flex;
  flex-direction: row;
  background-color: white;
  padding: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 2px 0px 8px 0px rgba(244, 244, 245, 0.75);
  border-radius: 14rpx;
}

.class-item-box:last-of-type {
  margin-bottom: 0;
}

.item-menu-name {
  display: flex;
  flex-direction: column;
  margin-left: 20rpx;
  width: 100%;

  .item-menu-name__name {
    font-weight: bold;
    font-size: 30rpx;
  }

  .item-menu-name__desc {
    margin: 20rpx 0;
    font-size: 20rpx;
    color: #909399;
  }
}

.item-menu-image {
  width: 50%;
  height: 160rpx;
  border-radius: 20rpx;
}

.item-menu-images {
  width: 30%;
  height: 130rpx;
  border-radius: 20rpx;
}
.bottom {
  text-align: center;
  font-size: 20rpx;
  color: rgb(89, 89, 89);
  height: 40rpx;
  line-height: 40rpx;
}
</style>
