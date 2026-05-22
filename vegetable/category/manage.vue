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
            <text class="manage__item-count">{{ item.foods?.length || 0 }} 个菜品</text>
          </view>
        </view>
        <view class="manage__item-actions">
          <view class="manage__item-edit" @tap="openEditDialog(item)">
            <uni-icons type="compose" size="14" color="#c2513d"></uni-icons>
            <text class="manage__item-edit-text">编辑</text>
          </view>
          <view class="manage__item-delete" @tap="handleDelete(item)">
            <uni-icons type="trash" size="14" color="#ba1a1a"></uni-icons>
            <text class="manage__item-delete-text">删除</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部统计 -->
    <view class="manage__footer">
      <text class="manage__footer-count">共 {{ market.length }} 个分类</text>
      <view class="manage__footer-add" @tap="openCreateDialog">
        <uni-icons type="plusempty" size="16" color="#fff"></uni-icons>
        <text class="manage__footer-add-text">新建菜品分类</text>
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
              <view class="dialog__upload" @tap="chooseEditImage">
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

    <!-- 创建分类弹窗 -->
    <view v-if="showCreateDialog" class="dialog-mask" @tap="closeCreateDialog">
      <view class="dialog" @tap.stop>
        <view class="dialog__head">
          <text class="dialog__title">新建分类</text>
          <view class="dialog__title-line"></view>
        </view>
        <view class="dialog__body">
          <view class="dialog__field">
            <text class="dialog__label">分类名称</text>
            <input
              class="dialog__input"
              v-model="createName"
              placeholder="输入分类名称"
              placeholder-class="dialog__placeholder"
            />
          </view>
          <view class="dialog__field">
            <text class="dialog__label">分类图片</text>
            <view class="dialog__img-row">
              <image
                v-if="createPreviewImage"
                :src="createPreviewImage"
                class="dialog__img"
                mode="aspectFill"
              ></image>
              <view v-else class="dialog__img-placeholder">
                <uni-icons type="image" size="24" color="#b8a898"></uni-icons>
              </view>
              <view class="dialog__upload" @tap="chooseCreateImage">
                <uni-icons type="camera" size="18" color="#b8a898"></uni-icons>
                <text class="dialog__upload-text">{{ createPreviewImage ? '更换' : '上传' }}</text>
              </view>
            </view>
          </view>
        </view>
        <view class="dialog__actions">
          <view class="dialog__btn dialog__btn--cancel" @tap="closeCreateDialog">
            <text>取消</text>
          </view>
          <view class="dialog__btn dialog__btn--save" @tap="saveCreate">
            <text>创建</text>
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
import { updateCategory, addCategory, deleteCategory, getFood } from '@/service/market';
import { transformUrl } from '@/utils/url';

const marketStore = useMarketStore();
const { market } = storeToRefs(marketStore);
const { updateFoods } = marketStore;

// ========== 编辑弹窗 ==========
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

const chooseEditImage = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      editPreviewImage.value = res.tempFilePaths[0];
      compressEditImage(res.tempFiles[0]);
    },
  });
};

const compressEditImage = (file) => {
  uni.showLoading({ title: '加载中...', mask: true });
  // #ifndef H5
  uni.compressImage({
    src: file.path,
    quality: 50,
    success: (res) => {
      uploadEditImage(res.tempFilePath);
    },
    fail: () => {
      uni.showToast({ title: '图片压缩失败', icon: 'none' });
    },
  });
  // #endif
  // #ifdef H5
  uploadEditImage(file.path);
  // #endif
};

const uploadEditImage = (path) => {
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

// ========== 创建弹窗 ==========
const showCreateDialog = ref(false);
const createName = ref('');
const createPreviewImage = ref('');
const createUploadedImage = ref('');

const openCreateDialog = () => {
  createName.value = '';
  createPreviewImage.value = '';
  createUploadedImage.value = '';
  showCreateDialog.value = true;
};

const closeCreateDialog = () => {
  showCreateDialog.value = false;
};

const chooseCreateImage = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      createPreviewImage.value = res.tempFilePaths[0];
      compressCreateImage(res.tempFiles[0]);
    },
  });
};

const compressCreateImage = (file) => {
  uni.showLoading({ title: '加载中...', mask: true });
  // #ifndef H5
  uni.compressImage({
    src: file.path,
    quality: 50,
    success: (res) => {
      uploadCreateImage(res.tempFilePath);
    },
    fail: () => {
      uni.showToast({ title: '图片压缩失败', icon: 'none' });
    },
  });
  // #endif
  // #ifdef H5
  uploadCreateImage(file.path);
  // #endif
};

const uploadCreateImage = (path) => {
  uni.uploadFile({
    url: '/market/uploadImage',
    filePath: path,
    name: 'file',
    dataType: 'json',
    success(res) {
      const data = JSON.parse(res.data);
      createUploadedImage.value = data.data;
      uni.hideLoading();
    },
    fail(err) {
      uni.hideLoading();
      console.error('上传失败:', err);
    },
  });
};

const saveCreate = () => {
  if (!createName.value.trim()) {
    uni.showToast({ title: '请输入分类名称', icon: 'none' });
    return;
  }
  if (!createUploadedImage.value) {
    uni.showToast({ title: '请上传分类图片', icon: 'none' });
    return;
  }

  addCategory({
    name: createName.value.trim(),
    image: createUploadedImage.value,
  }).then(() => {
    showCreateDialog.value = false;
    fetchData();
  });
};

// ========== 删除 ==========
const handleDelete = (item) => {
  uni.showModal({
    title: '确认删除',
    content: `确定要删除分类"${item.name}"吗？该分类下的所有菜品也会被删除。`,
    confirmText: '删除',
    confirmColor: '#ba1a1a',
    success: (res) => {
      if (res.confirm) {
        deleteCategory(item._id).then(() => {
          uni.showToast({ title: '删除成功', icon: 'success' });
          fetchData();
        });
      }
    },
  });
};

// ========== 数据刷新 ==========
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

.manage__item-actions {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.manage__item-edit {
  display: flex;
  align-items: center;
  justify-content: center;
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

.manage__item-delete {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6rpx;
  padding: 12rpx 24rpx;
  border-radius: 28rpx;
  border: 1rpx solid #ba1a1a;
}

.manage__item-delete-text {
  font-size: 24rpx;
  color: #ba1a1a;
  font-weight: 500;
}

/* 底部统计 */
.manage__footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48rpx 24rpx 32rpx;
}

.manage__footer-count {
  font-size: 24rpx;
  color: #b8a898;
  margin-bottom: 24rpx;
}

.manage__footer-add {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  padding: 20rpx 48rpx;
  background: #c2513d;
  border-radius: 48rpx;
  box-shadow: 0 4rpx 14rpx rgba(194, 81, 61, 0.25);
}

.manage__footer-add-text {
  font-size: 28rpx;
  color: #fff;
  font-weight: 600;
}

/* 弹窗 */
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

.dialog__img-placeholder {
  width: 120rpx;
  height: 120rpx;
  border-radius: 20rpx;
  border: 1rpx dashed #b8a898;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 24rpx;
  background: #faf6f1;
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
