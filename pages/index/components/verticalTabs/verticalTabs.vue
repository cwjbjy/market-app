<template>
  <view class="vertical-tabs">
    <!-- 左侧菜单 -->
    <scroll-view class="vertical-tabs__menu" scroll-y :show-scrollbar="false">
      <view
        v-for="(item, index) in market"
        :key="index"
        class="u-tab-item"
        :class="[current == index ? 'u-tab-item-active' : '']"
        :data-current="index"
        @tap.stop="switchMenu(index)"
      >
        <image :src="item.image" class="vertical-tabs__menu-icon"></image>
        <text class="vertical-tabs__menu-text">{{ item.name }}</text>
      </view>
    </scroll-view>
    <!-- 右侧内容 -->
    <scroll-view
      ref="rightScrollView"
      scroll-y
      class="vertical-tabs__content"
      :show-scrollbar="false"
      :scroll-with-animation="true"
      :scroll-into-view="isProgrammaticScroll ? `content-${current}` : ''"
      @scroll="handleRightScroll"
    >
      <view v-for="(item, index) in market" :key="index" class="vertical-tabs__section">
        <view :id="`content-${index}`" class="item-title">
          <text>{{ item.name }}</text>
        </view>
        <view class="class-item">
          <view
            v-for="(item1, index1) in item.foods"
            :key="index1"
            class="class-item-box"
            :style="{ animationDelay: `${index1 * 0.05}s` }"
          >
            <view class="class-item-content" @click="onDetail(item._id, item1._id)">
              <image
                class="item-menu-image"
                :src="transformUrl(item1.image)"
                mode="aspectFill"
                :lazy-load="true"
              ></image>
              <view class="item-menu-name">
                <text class="item-menu-name__name">{{ item1.name }}</text>
                <view class="item-menu-name__desc u-line-2">配料：{{ item1.burden }}</view>
                <number-pick v-if="currentType === 0" :data="item1"></number-pick>
              </view>
            </view>
            <view v-if="currentType === 1" class="class-item-operation">
              <view class="btn" @click="onDelete(item._id, item1)">删除</view>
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
import { onLoad, onUnload, onPullDownRefresh } from '@dcloudio/uni-app';
import { ref, nextTick, onMounted, watch, getCurrentInstance } from 'vue';
import { storeToRefs } from 'pinia';
import { INDEX_REFRESH_HDATA } from '@/common/bus';
import { getFood, deleteFood } from '@/service/market';
import { useMarketStore } from '@/store/market';
import { transformUrl } from '@/utils/url';

defineProps({
  currentType: Number,
});

const marketStore = useMarketStore();

const { market } = storeToRefs(marketStore);

const { updateFoods } = marketStore;

// 当前激活的菜单索引
const current = ref(0);
// 存储右侧scroll-view的实例
const rightScrollView = ref(null);
// 存储每个分类的顶部位置
const categoryPositions = ref([]);
// 新增一个标志位，用于判断是否是程序触发的滚动
const isProgrammaticScroll = ref(false);

const { proxy } = getCurrentInstance();

// 处理菜单点击
const switchMenu = (index) => {
  if (index == current.value) return;
  isProgrammaticScroll.value = true;
  current.value = index;
  setTimeout(() => {
    isProgrammaticScroll.value = false;
  }, 500);
};

// 处理右侧滚动
const handleRightScroll = (e) => {
  // 如果是程序触发的滚动，则不处理
  if (isProgrammaticScroll.value) return;
  const scrollTop = e.detail.scrollTop;
  // 找到当前可见的分类
  const currentIndex = categoryPositions.value.findIndex(
    (pos, index) =>
      scrollTop >= pos &&
      (index === categoryPositions.value.length - 1 || scrollTop < categoryPositions.value[index + 1]),
  );
  if (currentIndex !== -1 && current.value !== currentIndex) {
    current.value = currentIndex;
  }
};

// 计算每个分类的顶部位置
const calculatePositions = () => {
  nextTick(() => {
    const query = uni.createSelectorQuery().in(proxy);
    categoryPositions.value = [];
    let firstPositions = 0;
    market.value.forEach((_, index) => {
      query
        .select(`#content-${index}`)
        .boundingClientRect((data) => {
          if (data) {
            if (index === 0) {
              firstPositions = data.top;
            }
            categoryPositions.value[index] = data.top - firstPositions;
          }
        })
        .exec();
    });
  });
};

//查看菜单详情
const onDetail = (categoryId, foodId) => {
  uni.navigateTo({
    url: `/vegetable/index/detail?categoryId=${categoryId}&foodId=${foodId}`,
  });
};

//删除
const onDelete = (categoryId, food) => {
  deleteFood({ categoryId, foodId: food._id, image: food.image }).then(() => {
    fetchData();
  });
};

//获取数据
const fetchData = () => {
  getFood().then((res) => {
    updateFoods(res);
  });
};

// 监听页面加载和刷新数据事件
onLoad(() => {
  fetchData();
  uni.$on(INDEX_REFRESH_HDATA, () => {
    fetchData();
  });
});

onUnload(() => {
  uni.$off(INDEX_REFRESH_HDATA);
});

onPullDownRefresh(() => {
  getFood().then((res) => {
    updateFoods(res);
    uni.stopPullDownRefresh();
  });
});

// 在数据加载完成后计算位置
onMounted(() => {
  calculatePositions();
});

// 监听market数据变化重新计算位置
watch(
  market,
  () => {
    calculatePositions();
  },
  { deep: true },
);
</script>

<style lang="scss" scoped>
.vertical-tabs {
  display: flex;
  overflow: hidden;
  /* #ifdef H5 */
  height: calc(100vh - 474rpx - var(--tab-bar-height));
  /* #endif */

  /* #ifdef MP-WEIXIN */
  height: calc(100vh - 486rpx);
  /* #endif */
}

.vertical-tabs__menu {
  width: 160rpx;
  height: 100%;
  background-color: #f8f8f8;
}

.vertical-tabs__menu-text {
  text-align: center;
  padding: 0 10rpx;
  font-size: 24rpx;
}

.u-tab-item {
  height: 160rpx;
  background: #f8f8f8;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  color: #666;
  transition: all 0.3s ease;
  &:active {
    background-color: #f0f0f0;
  }
}

.u-tab-item-active {
  position: relative;
  color: #ee2f37;
  font-weight: bold;
  background: #fff;

  &::before {
    content: '';
    position: absolute;
    border-left: 4px solid #ee2f37;
    height: 160rpx;
    left: 0;
    top: 0;
  }
}

.vertical-tabs__menu-icon {
  margin-bottom: 16rpx;
  width: 70rpx;
  height: 70rpx;
  transition: all 0.3s ease;
}

.u-tab-item-active .vertical-tabs__menu-icon {
  transform: scale(1.1);
}

.item-title {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
  padding: 24rpx 24rpx 16rpx;
}

.vertical-tabs__section {
  padding: 0 16rpx;
  padding-bottom: 0;
}

.vertical-tabs__content {
  background-color: #fff;
  flex: 1;
}

.class-item {
  padding: 0 8rpx;
}

.class-item-box {
  background-color: white;
  padding: 24rpx;
  margin-bottom: 24rpx;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  animation: fadeInUp 0.5s both;

  &:active {
    transform: translateY(-2rpx);
    box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.1);
  }
}

.class-item-content {
  display: flex;
}

.item-menu-name {
  display: flex;
  flex-direction: column;
  margin-left: 24rpx;
  width: 100%;
  height: 160rpx;
  justify-content: space-between;

  .item-menu-name__name {
    font-weight: bold;
    font-size: 32rpx;
    color: #333;
  }

  .item-menu-name__desc {
    margin-top: 8rpx;
    font-size: 24rpx;
    color: #999;
    flex: 1;
  }
  .u-line-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

.item-menu-price {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .price {
    font-size: 32rpx;
    color: #ee2f37;
    font-weight: bold;
  }
}

.item-menu-image {
  width: 50%;
  height: 160rpx;
  border-radius: 16rpx;
  object-fit: cover;
}

.class-item-operation {
  display: flex;
  margin-top: 20rpx;
  justify-content: flex-end;
}

.btn {
  padding: 0 24rpx;
  font-size: 24rpx;
  border: 1px solid #ddd;
  color: #666;
  text-align: center;
  height: 50rpx;
  line-height: 50rpx;
  border-radius: 25rpx;
  transition: all 0.3s;

  &:active {
    background-color: #f5f5f5;
  }
}

.bottom {
  text-align: center;
  font-size: 24rpx;
  color: #999;
  padding-bottom: 20rpx;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
