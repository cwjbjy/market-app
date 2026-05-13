<template>
  <view class="create">
    <!-- 图片上传区 -->
    <view class="create__section">
      <text class="create__section-title">菜品图片</text>
      <view v-if="imageUrl" class="create__preview">
        <image class="create__preview-img" :src="imageUrl" mode="aspectFill"></image>
        <view class="create__preview-clear" @tap="clear">
          <uni-icons type="clear" size="16" color="#fff"></uni-icons>
        </view>
      </view>
      <view v-else class="create__upload" @tap="pickImage">
        <uni-icons type="camera-filled" size="36" color="var(--color-text-muted)"></uni-icons>
        <text class="create__upload-text">点击上传图片</text>
        <text class="create__upload-hint">支持 JPG、PNG，不超过 10MB</text>
      </view>
      <uni-file-picker
        v-show="false"
        ref="picker"
        file-mediatype="image"
        limit="1"
        :auto-upload="false"
        @select="select"
      />
    </view>

    <!-- 表单区 -->
    <view class="create__form-card">
      <view class="create__field">
        <text class="create__label">菜谱名称</text>
        <input
          v-model="formData.name"
          class="create__input"
          type="text"
          placeholder="输入菜谱名称"
        />
      </view>

      <view class="create__field">
        <text class="create__label">食材配料</text>
        <textarea
          v-model="formData.burden"
          class="create__textarea create__textarea--sm"
          placeholder="输入配料，用逗号分隔"
          :maxlength="200"
        ></textarea>
      </view>

      <view class="create__field">
        <text class="create__label">制作过程</text>
        <textarea
          v-model="formData.describe"
          class="create__textarea create__textarea--lg"
          placeholder="详细描述制作步骤"
          :maxlength="500"
        ></textarea>
      </view>

      <view class="create__field">
        <text class="create__label">菜品分类</text>
        <uni-data-select
          v-model="formData.category"
          :localdata="range"
          placeholder="选择分类"
          @change="change"
        ></uni-data-select>
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="create__submit-wrap">
      <view class="create__submit" @tap="submitForm">
        <text>保存菜品</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app';
import { ref, reactive, markRaw } from 'vue';

import { INDEX_REFRESH_HDATA } from '@/common/bus';
import { addFood, updateFood, updateFoodWithoutImage } from '@/service/market';
import { transformUrl } from '@/utils/url';
import { useMarketFood } from './hooks/useMarketFood';

const { getFoodById, getMarket } = useMarketFood();

let file = markRaw();

const formData = reactive({ name: '', burden: '', describe: '', category: '' });
const imageUrl = ref('');
const oldImageUrl = ref('');
const foodId = ref('');
const categoryId = ref('');

const range = ref(getMarket());

const select = (e) => {
  file = e.tempFiles[0];
};

const change = (e) => {
  formData.category = e;
};

const pickImage = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      imageUrl.value = res.tempFilePaths[0];
      uni.showToast({ title: '图片已选择', icon: 'none' });
    },
  });
};

const onAddFood = (image) => {
  addFood({
    categoryId: formData.category,
    foods: [
      {
        name: formData.name,
        describe: formData.describe,
        burden: formData.burden,
        image,
      },
    ],
  }).then(() => {
    uni.hideLoading();
    uni.$emit(INDEX_REFRESH_HDATA);
    uni.switchTab({
      url: '/pages/index/index',
    });
  });
};

const onUpdateFood = (image) => {
  updateFood({
    categoryId: categoryId.value,
    foodId: foodId.value,
    targetCategoryId: formData.category,
    name: formData.name,
    describe: formData.describe,
    burden: formData.burden,
    image: image,
    oldImage: oldImageUrl.value,
  }).then(() => {
    uni.hideLoading();
    uni.$emit(INDEX_REFRESH_HDATA);
    uni.switchTab({
      url: '/pages/index/index',
    });
  });
};

const uploadImage = (path) => {
  uni.uploadFile({
    url: '/market/uploadImage',
    filePath: path,
    name: 'file',
    dataType: 'json',
    success(res) {
      const data = JSON.parse(res.data);
      if (!foodId.value) {
        onAddFood(data.data);
      } else {
        onUpdateFood(data.data);
      }
    },
    fail(err) {
      console.error('上传失败:', err);
    },
  });
};

const compressImage = (file) => {
  uni.showLoading({ title: '加载中...', mask: true });
  // #ifndef H5
  uni.compressImage({
    src: file.path || file.tempFilePath,
    quality: 50,
    success: (res) => {
      uploadImage(res.tempFilePath);
    },
    fail: () => {
      uni.showToast({
        title: '图片压缩失败',
        icon: 'none',
      });
    },
  });
  // #endif
  // #ifdef H5
  uploadImage(file.path || file.tempFilePath);
  // #endif
};

const onUpdateFoodWithoutImage = () => {
  updateFoodWithoutImage({
    categoryId: categoryId.value,
    foodId: foodId.value,
    targetCategoryId: formData.category,
    name: formData.name,
    describe: formData.describe,
    burden: formData.burden,
  }).then(() => {
    uni.$emit(INDEX_REFRESH_HDATA);
    uni.switchTab({
      url: '/pages/index/index',
    });
  });
};

const submitForm = () => {
  if (!imageUrl.value) {
    uni.showToast({ title: '请选择图片', icon: 'none' });
    return;
  }

  if (!formData.name) {
    uni.showToast({ title: '请输入菜谱名称', icon: 'none' });
    return;
  }

  if (!formData.describe) {
    uni.showToast({ title: '请输入制作步骤', icon: 'none' });
    return;
  }

  if (!formData.burden) {
    uni.showToast({ title: '请输入配料', icon: 'none' });
    return;
  }

  if (!formData.category) {
    uni.showToast({ title: '请选择分类', icon: 'none' });
    return;
  }

  if (imageUrl.value && foodId.value && !oldImageUrl.value) {
    onUpdateFoodWithoutImage();
    return;
  }

  // 有新的图片文件需要上传
  if (file && file.path) {
    compressImage(file);
  } else if (imageUrl.value && !oldImageUrl.value) {
    // 新选择的图片（通过 chooseImage）
    compressImage({ path: imageUrl.value });
  } else {
    onUpdateFoodWithoutImage();
  }
};

const clear = () => {
  imageUrl.value = '';
  file = markRaw();
};

onLoad((options) => {
  if (options.foodId) {
    foodId.value = options.foodId;
    categoryId.value = options.categoryId;
    const food = getFoodById(options.foodId);
    if (food) {
      formData.name = food.name;
      formData.burden = food.burden;
      formData.describe = food.describe;
      formData.category = options.categoryId;
      imageUrl.value = transformUrl(food.image);
      oldImageUrl.value = food.image;
    }
  }
});
</script>

<style lang="scss" scoped>
.create {
  min-height: 100vh;
  background: var(--color-bg);
  padding: 24rpx;
  padding-bottom: 60rpx;
}

.create__section {
  margin-bottom: 24rpx;
}
.create__section-title {
  display: block;
  font-size: 28rpx;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 20rpx;
}

/* 图片上传 */
.create__preview {
  position: relative;
  display: inline-block;
}
.create__preview-img {
  width: 200rpx;
  height: 200rpx;
  border-radius: var(--radius-md);
}
.create__preview-clear {
  position: absolute;
  top: -10rpx;
  right: -10rpx;
  width: 44rpx;
  height: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  border-radius: 50%;
}
.create__upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14rpx;
  height: 200rpx;
  width: 200rpx;
  border: 2rpx dashed var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-card);
}
.create__upload-text {
  font-size: 24rpx;
  color: var(--color-text-secondary);
  font-weight: 500;
}
.create__upload-hint {
  font-size: 20rpx;
  color: var(--color-text-muted);
}

/* 表单卡片 */
.create__form-card {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: 28rpx;
  box-shadow: 0 2rpx 12rpx var(--color-shadow);
}
.create__field {
  margin-bottom: 28rpx;
}
.create__label {
  display: block;
  font-size: 26rpx;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 12rpx;
}
.create__input {
  background: var(--color-bg);
  border: 1rpx solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 20rpx 24rpx;
  font-size: 28rpx;
  color: var(--color-text);
}
.create__textarea {
  background: var(--color-bg);
  border: 1rpx solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 20rpx 24rpx;
  font-size: 28rpx;
  color: var(--color-text);
  width: 100%;
  box-sizing: border-box;
}
.create__textarea--sm {
  min-height: 120rpx;
}
.create__textarea--lg {
  min-height: 240rpx;
}

:deep(.uni-section-header__decoration) {
  display: none;
}

/* 提交按钮 */
.create__submit-wrap {
  margin-top: 40rpx;
  padding: 0 8rpx;
}
.create__submit {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 92rpx;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border-radius: var(--radius-xl);
  color: #fff;
  font-size: 30rpx;
  font-weight: 700;
  box-shadow: 0 6rpx 24rpx rgba(194, 81, 61, 0.35);
}
</style>
