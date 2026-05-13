<template>
  <view class="vtabs">
    <!-- 左侧分类栏 -->
    <scroll-view class="vtabs__sidebar" scroll-y :show-scrollbar="false">
      <view
        v-for="(item, index) in market"
        :key="index"
        class="vtabs__cat"
        :class="{ 'vtabs__cat--active': current == index }"
        @tap.stop="switchMenu(index)"
      >
        <image :src="transformUrl(item.image)" class="vtabs__cat-icon" mode="aspectFill"></image>
        <text class="vtabs__cat-name">{{ item.name }}</text>
        <view v-if="currentType === 1" class="vtabs__cat-edit" @tap.stop="openEditDialog(item)">
          <uni-icons type="compose" size="12" color="#fff"></uni-icons>
        </view>
      </view>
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
    >
      <view v-for="(item, index) in market" :key="index" class="vtabs__section">
        <view :id="`content-${index}`" class="vtabs__section-title">
          <view class="section-title-dot"></view>
          <text>{{ item.name }}</text>
          <view class="section-title-count">{{ item.foods?.length || 0 }}道</view>
        </view>
        <view class="vtabs__food-list">
          <view
            v-for="(food, fi) in item.foods"
            :key="fi"
            class="food-card"
            :style="{ animationDelay: `${fi * 0.06}s` }"
            @tap="onDetail(item._id, food._id)"
          >
            <view class="food-card__img-wrap">
              <image class="food-card__img" :src="transformUrl(food.image)" mode="aspectFill" :lazy-load="true"></image>
              <view v-if="food.num > 0" class="food-card__badge">
                <text>{{ food.num }}</text>
              </view>
            </view>
            <view class="food-card__body">
              <text class="food-card__name">{{ food.name }}</text>
              <text class="food-card__burden">配料：{{ food.burden }}</text>
              <view class="food-card__footer">
                <number-pick v-if="currentType === 0" :data="food"></number-pick>
                <view v-if="currentType === 1" class="food-card__del" @tap.stop="onDelete(item._id, food)">
                  <uni-icons type="trash" size="14" color="var(--color-text-muted)"></uni-icons>
                  <text>删除</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view class="vtabs__end">
        <view class="vtabs__end-line"></view>
        <text>已经到底啦~</text>
        <view class="vtabs__end-line"></view>
      </view>
    </scroll-view>

    <!-- 编辑分类弹窗 -->
    <view v-if="showEditDialog" class="dialog-mask" @tap="closeEditDialog">
      <view class="dialog" @tap.stop>
        <text class="dialog__title">编辑分类</text>
        <view class="dialog__body">
          <view class="dialog__field">
            <text class="dialog__label">分类名称</text>
            <input class="dialog__input" v-model="editName" placeholder="输入分类名称" />
          </view>
          <view class="dialog__field">
            <text class="dialog__label">分类图片</text>
            <view class="dialog__img-row">
              <image :src="editPreviewImage" class="dialog__img" mode="aspectFill"></image>
              <view class="dialog__upload" @tap="chooseImage">
                <uni-icons type="camera" size="18" color="var(--color-text-muted)"></uni-icons>
                <text>更换</text>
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

const onDelete = (categoryId, food) => {
  deleteFood({ categoryId, foodId: food._id, image: food.image }).then(() => {
    fetchData();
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

/* 左侧分类栏 */
.vtabs__sidebar {
  width: 168rpx;
  height: 100%;
  background: var(--color-card);
  padding-top: 8rpx;
}
.vtabs__cat {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 148rpx;
  margin: 6rpx 12rpx;
  border-radius: var(--radius-md);
  transition: all 0.3s ease;
  background: transparent;
}
.vtabs__cat--active {
  background: var(--color-primary-soft);
}
.vtabs__cat--active .vtabs__cat-name {
  color: var(--color-primary);
  font-weight: 700;
}
.vtabs__cat--active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6rpx;
  height: 40rpx;
  background: var(--color-primary);
  border-radius: 0 6rpx 6rpx 0;
}
.vtabs__cat-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  margin-bottom: 10rpx;
  border: 2rpx solid var(--color-border);
  transition:
    transform 0.3s ease,
    border-color 0.3s ease;
}
.vtabs__cat--active .vtabs__cat-icon {
  transform: scale(1.08);
  border-color: var(--color-primary);
}
.vtabs__cat-name {
  font-size: 22rpx;
  color: var(--color-text-secondary);
  transition: color 0.3s;
}
.vtabs__cat-edit {
  position: absolute;
  top: 8rpx;
  right: 8rpx;
  width: 32rpx;
  height: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  border-radius: 50%;
}

/* 右侧内容 */
.vtabs__content {
  flex: 1;
  background: var(--color-bg);
}
.vtabs__section {
  padding: 0 24rpx;
}
.vtabs__section-title {
  display: flex;
  align-items: center;
  gap: 12rpx;
  padding: 28rpx 8rpx 16rpx;
  font-size: 28rpx;
  font-weight: 700;
  color: var(--color-text);
}
.section-title-dot {
  width: 10rpx;
  height: 10rpx;
  border-radius: 50%;
  background: var(--color-primary);
}
.section-title-count {
  font-size: 22rpx;
  font-weight: 500;
  color: var(--color-text-muted);
  background: var(--color-bg-warm);
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
  margin-left: auto;
}

/* 食物卡片 */
.vtabs__food-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  padding-bottom: 24rpx;
}
.food-card {
  display: flex;
  background: var(--color-card);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: 0 2rpx 16rpx var(--color-shadow);
  transition: transform 0.2s ease;
  animation: cardIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.food-card__img-wrap {
  position: relative;
  width: 180rpx;
  height: 160rpx;
  flex-shrink: 0;
}
.food-card__img {
  width: 100%;
  height: 100%;
}
.food-card__badge {
  position: absolute;
  top: 8rpx;
  left: 8rpx;
  background: var(--color-primary);
  color: #fff;
  font-size: 20rpx;
  font-weight: 700;
  min-width: 36rpx;
  height: 36rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  padding: 0 8rpx;
}
.food-card__body {
  flex: 1;
  padding: 20rpx 20rpx 20rpx 20rpx;
  display: flex;
  flex-direction: column;
}
.food-card__name {
  font-size: 28rpx;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6rpx;
}
.food-card__burden {
  font-size: 22rpx;
  color: var(--color-text-secondary);
  flex: 1;
}
.food-card__del {
  display: flex;
  align-items: center;
  gap: 4rpx;
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
  background: var(--color-bg-warm);
  font-size: 22rpx;
  color: var(--color-text-muted);
}

.vtabs__end {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16rpx;
  padding: 40rpx 0;
  font-size: 22rpx;
  color: var(--color-text-muted);
}
.vtabs__end-line {
  width: 60rpx;
  height: 1rpx;
  background: var(--color-border);
}

/* 编辑弹窗 */
.dialog-mask {
  position: fixed;
  inset: 0;
  background: rgba(44, 24, 16, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}
.dialog {
  width: 620rpx;
  background: var(--color-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.dialog__title {
  display: block;
  text-align: center;
  font-size: 30rpx;
  font-weight: 700;
  color: var(--color-text);
  padding: 36rpx 0 20rpx;
}
.dialog__body {
  padding: 0 40rpx 32rpx;
}
.dialog__field {
  margin-bottom: 24rpx;
}
.dialog__label {
  display: block;
  font-size: 24rpx;
  color: var(--color-text-secondary);
  margin-bottom: 12rpx;
  font-weight: 500;
}
.dialog__input {
  background: var(--color-bg);
  border: 1rpx solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 18rpx 20rpx;
  font-size: 28rpx;
  color: var(--color-text);
}
.dialog__img-row {
  display: flex;
  align-items: center;
  gap: 20rpx;
}
.dialog__img {
  width: 120rpx;
  height: 120rpx;
  border-radius: var(--radius-md);
  border: 1rpx solid var(--color-border);
}
.dialog__upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6rpx;
  padding: 20rpx 28rpx;
  border-radius: var(--radius-md);
  background: var(--color-bg);
  font-size: 22rpx;
  color: var(--color-text-muted);
}
.dialog__actions {
  display: flex;
  border-top: 1rpx solid var(--color-border);
}
.dialog__btn {
  flex: 1;
  text-align: center;
  padding: 28rpx 0;
  font-size: 28rpx;
  font-weight: 600;
}
.dialog__btn--cancel {
  color: var(--color-text-muted);
  border-right: 1rpx solid var(--color-border);
}
.dialog__btn--save {
  color: var(--color-primary);
}

@keyframes cardIn {
  from {
    opacity: 0;
    transform: translateY(16rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
