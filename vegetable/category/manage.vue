<template>
  <view class="manage">
    <view class="manage__list">
      <view v-for="item in market" :key="item._id" class="manage__item">
        <view class="manage__item-left">
          <view class="manage__item-icon-wrap">
            <image :src="transformUrl(item.image)" class="manage__item-icon" mode="aspectFill"></image>
          </view>
          <view class="manage__item-info">
            <text class="manage__item-name">{{ item.name }}</text>
            <text class="manage__item-count">{{ item.foods?.length || 0 }}道</text>
          </view>
        </view>
        <view class="manage__item-edit" @tap="openEditDialog(item)">
          <uni-icons type="compose" size="14" color="#c2513d"></uni-icons>
          <text class="manage__item-edit-text">编辑</text>
        </view>
      </view>
    </view>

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
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useMarketStore } from '@/store/market';
import { updateCategory, getFood } from '@/service/market';
import { transformUrl } from '@/utils/url';

const marketStore = useMarketStore();
const { market } = storeToRefs(marketStore);
const { updateFoods } = marketStore;

const showEditDialog = ref(false);
const editingCategory = ref(null);
const editName = ref('');
const editPreviewImage = ref('');
const editUploadedImage = ref('');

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

const fetchData = () => {
  getFood().then((res) => {
    updateFoods(res);
  });
};
</script>

<style lang="scss" scoped>
.manage {
  min-height: 100vh;
  background: #faf6f1;
  padding: 24rpx 0;
}

.manage__list {
  padding: 0 24rpx;
}

.manage__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 16rpx;
  border: 1rpx solid #ede4d8;
}

.manage__item-left {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.manage__item-icon-wrap {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  border: 2rpx solid #ede4d8;
  overflow: hidden;
  flex-shrink: 0;
  margin-right: 20rpx;
}

.manage__item-icon {
  width: 100%;
  height: 100%;
}

.manage__item-info {
  display: flex;
  flex-direction: column;
}

.manage__item-name {
  font-size: 28rpx;
  font-weight: 600;
  color: #2c1810;
  margin-bottom: 6rpx;
}

.manage__item-count {
  font-size: 22rpx;
  color: #b8a898;
}

.manage__item-edit {
  display: flex;
  align-items: center;
  gap: 6rpx;
  padding: 12rpx 24rpx;
  border-radius: 28rpx;
  border: 1rpx solid #c2513d;
}

.manage__item-edit-text {
  font-size: 24rpx;
  color: #c2513d;
  font-weight: 500;
}

/* 编辑弹窗 */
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
</style>
