<template>
  <view class="vtabs">
    <!-- 左侧分类栏 -->
    <scroll-view class="vtabs__sidebar" scroll-y :show-scrollbar="false" :enhanced="true">
      <view
        v-for="(item, index) in market"
        :key="index"
        class="vtabs__cat"
        :class="{ 'vtabs__cat--active': current == index }"
        @tap.stop="switchMenu(index)"
      >
        <view class="vtabs__cat-icon-wrap">
          <image :src="transformUrl(item.image)" class="vtabs__cat-icon" mode="aspectFill"></image>
        </view>
        <text class="vtabs__cat-name">{{ item.name }}</text>
        <view v-if="currentType === 1" class="vtabs__cat-edit" @tap.stop="openEditDialog(item)">
          <uni-icons type="compose" size="12" color="#fff"></uni-icons>
        </view>
      </view>
      <view class="vtabs__sidebar-footer"></view>
    </scroll-view>

    <!-- 右侧内容区 -->
    <scroll-view
      ref="rightScrollView"
      scroll-y
      class="vtabs__content"
      :show-scrollbar="false"
      :scroll-with-animation="true"
      :scroll-into-view="isProgrammaticScroll ? `content-${current}` : ''"
      @scroll="handleRightScroll"
      :enhanced="true"
    >
      <view v-for="(item, index) in market" :key="index" class="vtabs__section">
        <view :id="`content-${index}`" class="vtabs__section-title">
          <view class="section-title-dot"></view>
          <text class="section-title-text">{{ item.name }}</text>
          <view class="section-title-count">{{ item.foods?.length || 0 }}道</view>
        </view>
        <view class="vtabs__food-list">
          <uni-swipe-action>
            <uni-swipe-action-item
              v-for="(food, fi) in item.foods"
              :key="fi"
              :right-options="rightOptions"
              @click="onSwipeClick($event, item._id, food)"
              class="food-card__del"
            >
              <view class="food-card" :style="{ animationDelay: `${fi * 0.06}s` }" @tap="onDetail(item._id, food._id)">
                <view class="food-card__img-wrap">
                  <image
                    class="food-card__img"
                    :src="transformUrl(food.image)"
                    mode="aspectFill"
                    :lazy-load="true"
                  ></image>
                </view>
                <view class="food-card__body">
                  <text class="food-card__name">{{ food.name }}</text>
                  <text class="food-card__burden">配料：{{ food.burden }}</text>
                  <view class="food-card__footer">
                    <number-pick v-if="currentType === 0" :data="food"></number-pick>
                  </view>
                </view>
              </view>
            </uni-swipe-action-item>
          </uni-swipe-action>
        </view>
      </view>
      <view class="vtabs__end">
        <view class="vtabs__end-line"></view>
        <text class="vtabs__end-text">已经到底啦~</text>
        <view class="vtabs__end-line"></view>
      </view>
    </scroll-view>

    <!-- 编辑分类弹窗 -->
    <view v-if="showEditDialog" class="dialog-mask" @tap="closeEditDialog">
      <view class="dialog" @tap.stop>
        <view class="dialog__head">
          <text class="dialog__title">编辑分类</text>
          <view class="dialog__title-line"></view>
        </view>
        <view class="dialog__body">
          <view class="dialog__field">
            <text class="dialog__label">分类名称</text>
            <input
              class="dialog__input"
              v-model="editName"
              placeholder="输入分类名称"
              placeholder-class="dialog__placeholder"
            />
          </view>
          <view class="dialog__field">
            <text class="dialog__label">分类图片</text>
            <view class="dialog__img-row">
              <image :src="editPreviewImage" class="dialog__img" mode="aspectFill"></image>
              <view class="dialog__upload" @tap="chooseImage">
                <uni-icons type="camera" size="18" color="#b8a898"></uni-icons>
                <text class="dialog__upload-text">更换</text>
              </view>
            </view>
          </view>
        </view>
        <view class="dialog__actions">
          <view class="dialog__btn dialog__btn--cancel" @tap="closeEditDialog">
            <text>取消</text>
          </view>
          <view class="dialog__btn dialog__btn--save" @tap="saveEdit">
            <text>保存</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onLoad, onUnload, onPullDownRefresh } from '@dcloudio/uni-app';
import { ref, nextTick, onMounted, watch, getCurrentInstance } from 'vue';
import { storeToRefs } from 'pinia';
import { INDEX_REFRESH_HDATA } from '@/common/bus';
import { getFood, deleteFood, updateCategory } from '@/service/market';
import { useMarketStore } from '@/store/market';
import { transformUrl } from '@/utils/url';

defineProps({
  currentType: Number,
});

const marketStore = useMarketStore();

const { market } = storeToRefs(marketStore);

// 右滑删除按钮配置
const rightOptions = ref([
  {
    text: '删除',
    style: {
      backgroundColor: '#c2513d',
      color: '#FFFFFF',
      fontSize: '28rpx',
    },
  },
]);

const { updateFoods } = marketStore;

const current = ref(0);
const rightScrollView = ref(null);
const categoryPositions = ref([]);
const isProgrammaticScroll = ref(false);

const { proxy } = getCurrentInstance();

// 编辑分类
const showEditDialog = ref(false);
const editingCategory = ref(null);
const editName = ref('');
const editPreviewImage = ref('');
const editUploadedImage = ref('');

const switchMenu = (index) => {
  if (index == current.value) return;
  isProgrammaticScroll.value = true;
  current.value = index;
  setTimeout(() => {
    isProgrammaticScroll.value = false;
  }, 500);
};

const handleRightScroll = (e) => {
  if (isProgrammaticScroll.value) return;
  const scrollTop = e.detail.scrollTop;
  const currentIndex = categoryPositions.value.findIndex(
    (pos, index) =>
      scrollTop >= pos &&
      (index === categoryPositions.value.length - 1 || scrollTop < categoryPositions.value[index + 1]),
  );
  if (currentIndex !== -1 && current.value !== currentIndex) {
    current.value = currentIndex;
  }
};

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

const onDetail = (categoryId, foodId) => {
  uni.navigateTo({
    url: `/vegetable/index/detail?categoryId=${categoryId}&foodId=${foodId}`,
  });
};

// 滑动删除点击事件
const onSwipeClick = (e, categoryId, food) => {
  if (e.content.text === '删除') {
    onDelete(categoryId, food);
  }
};

// 删除确认
const onDelete = (categoryId, food) => {
  uni.showModal({
    title: '确认删除',
    content: `确定要删除「${food.name}」吗？`,
    confirmText: '删除',
    confirmColor: '#c2513d',
    success: (res) => {
      if (res.confirm) {
        deleteFood({ categoryId, foodId: food._id, image: food.image }).then(() => {
          fetchData();
        });
      }
    },
  });
};

const fetchData = () => {
  getFood().then((res) => {
    updateFoods(res);
  });
};

// 编辑分类弹窗
const openEditDialog = (item) => {
  editingCategory.value = item;
  editName.value = item.name;
  editPreviewImage.value = item.image;
  editUploadedImage.value = '';
  showEditDialog.value = true;
};

const closeEditDialog = () => {
  showEditDialog.value = false;
  editingCategory.value = null;
};

const chooseImage = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      editPreviewImage.value = res.tempFilePaths[0];
      compressImage(res.tempFiles[0]);
    },
  });
};

const compressImage = (file) => {
  uni.showLoading({ title: '加载中...', mask: true });
  // #ifndef H5
  uni.compressImage({
    src: file.path,
    quality: 50,
    success: (res) => {
      uploadImage(res.tempFilePath);
    },
    fail: () => {
      uni.showToast({ title: '图片压缩失败', icon: 'none' });
    },
  });
  // #endif
  // #ifdef H5
  uploadImage(file.path);
  // #endif
};

const uploadImage = (path) => {
  uni.uploadFile({
    url: '/market/uploadImage',
    filePath: path,
    name: 'file',
    dataType: 'json',
    success(res) {
      const data = JSON.parse(res.data);
      editUploadedImage.value = data.data;
      uni.hideLoading();
    },
    fail(err) {
      uni.hideLoading();
      console.error('上传失败:', err);
    },
  });
};

const saveEdit = () => {
  if (!editName.value.trim()) {
    uni.showToast({ title: '请输入分类名称', icon: 'none' });
    return;
  }

  updateCategory({
    id: editingCategory.value._id,
    name: editName.value.trim(),
    image: editUploadedImage.value || editingCategory.value.image,
  }).then(() => {
    showEditDialog.value = false;
    fetchData();
  });
};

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

onMounted(() => {
  calculatePositions();
});

watch(
  market,
  () => {
    calculatePositions();
  },
  { deep: true },
);
</script>

<style lang="scss" scoped>
//
// 爱情厨房 · 垂直分类标签 — 暖调美食编辑风格
// 兼容：微信小程序（无 gap / inset / 伪元素过渡 / 重阴影）
//

/* ============================================
   容器
   ============================================ */
.vtabs {
  display: flex;
  overflow: hidden;
  /* #ifdef H5 */
  height: calc(100vh - 434rpx - var(--tab-bar-height) - 100rpx);
  /* #endif */
  /* #ifdef MP-WEIXIN */
  height: calc(100vh - 446rpx);
  /* #endif */
}

/* ============================================
   左侧分类栏
   ============================================ */
.vtabs__sidebar {
  width: 168rpx;
  height: 100%;
  background: #ffffff;
  padding-top: 12rpx;
}

.vtabs__sidebar-footer {
  height: 24rpx;
}

.vtabs__cat {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 148rpx;
  margin: 8rpx 16rpx;
  border-radius: 20rpx;
  background: transparent;
  transition: background 0.25s ease;

  &--active {
    .vtabs__cat-name {
      color: #c2513d;
      font-weight: 700;
    }

    .vtabs__cat-icon-wrap {
      border-color: #c2513d;
      transform: scale(1.06);
    }
  }

  &--active::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 6rpx;
    height: 44rpx;
    background: #c2513d;
    border-radius: 0 6rpx 6rpx 0;
  }
}

.vtabs__cat-icon-wrap {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  margin-bottom: 10rpx;
  border: 2rpx solid #ede4d8;
  overflow: hidden;
  transition:
    transform 0.3s ease,
    border-color 0.25s ease;
}

.vtabs__cat-icon {
  width: 100%;
  height: 100%;
}

.vtabs__cat-name {
  font-size: 22rpx;
  color: #8b7355;
  line-height: 1.3;
  text-align: center;
  transition: color 0.25s;
  max-width: 120rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.vtabs__cat-edit {
  position: absolute;
  top: 8rpx;
  right: 8rpx;
  width: 34rpx;
  height: 34rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #c2513d;
  border-radius: 50%;
}

/* ============================================
   右侧内容区
   ============================================ */
.vtabs__content {
  flex: 1;
  background: #faf6f1;
}

.vtabs__section {
  padding: 0 24rpx;
}

/* 分区标题 */
.vtabs__section-title {
  display: flex;
  align-items: center;
  padding: 32rpx 8rpx 18rpx;
  font-size: 28rpx;
  font-weight: 700;
  color: #2c1810;
}

.section-title-dot {
  width: 10rpx;
  height: 10rpx;
  border-radius: 50%;
  background: #c2513d;
  flex-shrink: 0;
  margin-right: 12rpx;
}

.section-title-text {
  flex-shrink: 0;
  margin-right: 12rpx;
}

.section-title-count {
  font-size: 22rpx;
  font-weight: 500;
  color: #b8a898;
  background: #f0e9e0;
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
  margin-left: auto;
}

/* 食物卡片列表 */
.vtabs__food-list {
  display: flex;
  flex-direction: column;
}

.food-card {
  display: flex;
  background: #ffffff;
  border-radius: 20rpx;
  overflow: hidden;
  border: 1rpx solid #ede4d8;
  /* #ifdef H5 */
  box-shadow: 0 2rpx 12rpx rgba(44, 24, 16, 0.05);
  /* #endif */
  transition: transform 0.2s ease;
  animation: cardIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
  // margin-bottom: 16rpx;
}

.food-card__img-wrap {
  width: 180rpx;
  height: 160rpx;
  flex-shrink: 0;
  background: #fdf8f2;
}

.food-card__img {
  width: 100%;
  height: 100%;
}

.food-card__body {
  flex: 1;
  padding: 20rpx 20rpx 0 24rpx;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-width: 0;
}

.food-card__name {
  font-size: 28rpx;
  font-weight: 700;
  color: #2c1810;
  margin-bottom: 6rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.food-card__burden {
  font-size: 22rpx;
  color: #8b7355;
  line-height: 1.5;
  height: 32rpx;
  overflow: hidden;
  // white-space: nowrap;
  text-overflow: ellipsis;
}

.food-card__footer {
  display: flex;
  align-items: center;

  :deep(number-pick) {
    flex: 1;
    min-width: 0;
  }
}

.food-card__del {
  margin-bottom: 16rpx;
}

/* ============================================
   底部结束提示
   ============================================ */
.vtabs__end {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40rpx 0 32rpx;
}

.vtabs__end-line {
  width: 64rpx;
  height: 1rpx;
  background: #ede4d8;
}

.vtabs__end-text {
  font-size: 22rpx;
  color: #b8a898;
  margin: 0 16rpx;
  flex-shrink: 0;
}

/* ============================================
   编辑分类弹窗
   ============================================ */
.dialog-mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: rgba(44, 24, 16, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.dialog {
  width: 620rpx;
  background: #ffffff;
  border-radius: 28rpx;
  overflow: hidden;
}

.dialog__head {
  padding: 40rpx 0 16rpx;
  text-align: center;
}

.dialog__title {
  font-size: 32rpx;
  font-weight: 700;
  color: #2c1810;
}

.dialog__title-line {
  width: 48rpx;
  height: 4rpx;
  background: #c2513d;
  border-radius: 2rpx;
  margin: 16rpx auto 0;
}

.dialog__body {
  padding: 0 40rpx 32rpx;
}

.dialog__field {
  margin-bottom: 28rpx;
}

.dialog__field:last-child {
  margin-bottom: 0;
}

.dialog__label {
  display: block;
  font-size: 24rpx;
  color: #8b7355;
  margin-bottom: 12rpx;
  font-weight: 500;
}

.dialog__input {
  background: #faf6f1;
  border: 1rpx solid #ede4d8;
  border-radius: 12rpx;
  padding: 18rpx 20rpx;
  font-size: 28rpx;
  color: #2c1810;
}

.dialog__placeholder {
  color: #b8a898;
}

.dialog__img-row {
  display: flex;
  align-items: center;
}

.dialog__img {
  width: 120rpx;
  height: 120rpx;
  border-radius: 20rpx;
  border: 1rpx solid #ede4d8;
  flex-shrink: 0;
  margin-right: 24rpx;
}

.dialog__upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 28rpx;
  border-radius: 20rpx;
  background: #faf6f1;
}

.dialog__upload-text {
  font-size: 22rpx;
  color: #b8a898;
  margin-top: 6rpx;
}

.dialog__actions {
  display: flex;
  border-top: 1rpx solid #ede4d8;
}

.dialog__btn {
  flex: 1;
  text-align: center;
  padding: 28rpx 0;
  font-size: 28rpx;
  font-weight: 600;
  transition: background 0.2s ease;
}

.dialog__btn--cancel {
  color: #b8a898;
}

.dialog__btn--save {
  color: #c2513d;
  position: relative;
}

.dialog__btn--save::before {
  content: '';
  position: absolute;
  left: 0;
  top: 20%;
  bottom: 20%;
  width: 1rpx;
  background: #ede4d8;
}

/* ============================================
   卡片入场动画
   ============================================ */
@keyframes cardIn {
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
