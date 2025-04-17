<template>
  <view class="container">
    <!-- 左侧菜单 -->
    <scroll-view class="u-tab-view" scroll-y :show-scrollbar="false">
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
    >
      <view class="page-view" v-for="(item, index) in tabbar" :key="index">
        <view class="item-title" :id="`content-${index}`">
          <text>{{ item.name }}</text>
        </view>
        <view class="class-item">
          <view class="class-item-box" v-for="(item1, index1) in item.foods" :key="index1">
            <view class="class-item-content" @click="onDetail(item1._id)">
              <image
                class="item-menu-image"
                :src="transformUrl(item1.image)"
                mode="aspectFill"
                :lazy-load="true"
              ></image>
              <view class="item-menu-name">
                <text class="item-menu-name__name">{{ item1.name }}</text>
                <view class="item-menu-name__desc u-line-2">配料：{{ item1.burden }}</view>
              </view>
            </view>
            <view class="class-item-operation" v-if="props.current === 1">
              <view class="btn" @click="onAmend(item.name,item1._id)">修改</view>
              <view class="btn" @click="onDelete(item.name, item1)">删除</view>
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
import { ref } from "vue";
import { onLoad, onUnload } from "@dcloudio/uni-app";
import { REFRESHDATA } from "@/common/bus";
import { transformUrl } from "@/utils/url";
import { useMarketStore } from "@/store/market";

const props = defineProps(["current"]);

const marketStore = useMarketStore();
const { updateFoods } = marketStore;

// 响应式状态
const tabbar = ref();
const current = ref(0);

// 处理菜单点击
const swichMenu = (index) => {
  if (index == current.value) return;
  current.value = index;
};

//查看菜单详情
const onDetail = (id) => {
  uni.navigateTo({
    url: `/vegetable/index/detail?id=${id}`,
  });
};

//删除
const onDelete = (category, food) => {
  uni.request({
    url: "/deleteFood",
    method: "DELETE",
    data: {
      category,
      id: food._id,
      image: food.image,
    },
    success: (res) => {
      fetchData();
    },
  });
};

//修改
const onAmend = (category,id) => {
  uni.navigateTo({
    url: `/vegetable/index/create?category=${category}&id=${id}`,
  });
};

const fetchData = () => {
  uni.request({
    url: "/getAll",
    method: "GET",
    success: (res) => {
      const data = res.data?.data;
      tabbar.value = data;
      updateFoods(data);
    },
  });
};

onLoad(() => {
  fetchData();
  uni.$on(REFRESHDATA, () => {
    fetchData();
  });
});

onUnload(() => {
  uni.$off(REFRESHDATA);
});
</script>

<style lang="scss" scoped>
.container {
  display: flex;
  overflow: hidden;
  /* #ifdef H5 */
  height: calc(100vh - 288rpx - var(--tab-bar-height));
  /* #endif */

  /* #ifdef MP-WEIXIN */
  height: calc(100vh - 372rpx);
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
  background-color: white;
  padding: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 2px 0px 8px 0px rgba(244, 244, 245, 0.75);
  border-radius: 14rpx;
}

.class-item-content {
  display: flex;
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

.class-item-operation {
  display: flex;
  margin-top: 12px;
  justify-content: flex-end;
}
.bottom {
  text-align: center;
  font-size: 20rpx;
  color: rgb(89, 89, 89);
  height: 40rpx;
  line-height: 40rpx;
}

.btn {
  width: 60rpx;
  font-size: 24rpx;
  border: 2rpx solid #5c5c5c;
  color: #141414;
  text-align: center;
  height: 40rpx;
  line-height: 40rpx;
  margin-left: 32rpx;
}
</style>
