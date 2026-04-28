<template>
  <view class="container">
    <uni-section title-font-size="16px" title="样品" type="line"></uni-section>
    <view v-if="imageUrl" style="position: relative">
      <image class="image" :src="imageUrl" mode="aspectFill"></image>
      <view class="clear" @click="clear">
        <uni-icons type="clear" size="12"></uni-icons>
      </view>
    </view>
    <uni-file-picker v-else file-mediatype="image" limit="1" :auto-upload="false" @select="select" />
    <uni-section title-font-size="16px" title="菜谱名称" type="line"></uni-section>
    <view class="name"><input v-model="formData.name" type="text" placeholder="请设置菜谱名称" /></view>
    <uni-section title-font-size="16px" title="配料" type="line"></uni-section>
    <textarea v-model="formData.burden" class="textarea textarea_burden" placeholder="请输入配料" :maxlength="200"></textarea>
    <uni-section title-font-size="16px" title="制作过程" type="line"></uni-section>
    <textarea v-model="formData.describe" class="textarea textarea_describe" placeholder="请输入制作过程" :maxlength="500"></textarea>
    <uni-section title-font-size="16px" title="选择分类" type="line"></uni-section>
    <uni-data-select
      v-model="formData.category"
      :localdata="range"
      placeholder="请选择分类"
      @change="change"
    ></uni-data-select>
    <button type="primary" class="submit_btn" @click="submitForm">提交</button>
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
    url: '/market/uploadImage', // 替换为你的 Nest.js 上传接口地址
    filePath: path, // 文件路径
    name: 'file', // 后端接收文件的字段名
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
    src: file.path,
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
  uploadImage(file.path);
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
  if (!file && !imageUrl.value) {
    uni.showToast({
      title: '请上传图片',
      icon: 'none',
    });
    return;
  }

  if (!formData.name) {
    uni.showToast({
      title: '请输入菜谱名称',
      icon: 'none',
    });
    return;
  }

  if (!formData.describe) {
    uni.showToast({
      title: '请输入操作步骤',
      icon: 'none',
    });
    return;
  }

  if (!formData.burden) {
    uni.showToast({
      title: '请输入配料',
      icon: 'none',
    });
    return;
  }

  if (!formData.category) {
    uni.showToast({
      title: '请选择菜谱分类',
      icon: 'none',
    });
    return;
  }

  // 校验文件大小（限制为小于 5MB）
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file && file.size > maxSize) {
    uni.showToast({
      title: '图片大小不能超过 10MB',
      icon: 'none',
    });
    return;
  }

  if (imageUrl.value) {
    //未新上传图片
    onUpdateFoodWithoutImage();
  } else {
    //上传前先压缩图片
    compressImage(file);
  }
};

const clear = () => {
  imageUrl.value = '';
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
.container {
  padding: 32rpx;
  padding-top: 0;
}
.image {
  width: 216rpx;
  height: 216rpx;
}
.clear {
  position: absolute;
  left: 176rpx;
  width: 40rpx;
  height: 40rpx;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.uni-section-header__decoration) {
  height: 32rpx !important;
  position: relative;
  top: 2rpx;
}

:deep(.uni-section-header) {
  padding-left: 0 !important;
}
.name {
  border: 2rpx solid #f0f0f0;
  padding: 8rpx 24rpx;
}
.textarea {
  border: 2rpx solid #f0f0f0;
  width: auto;

  padding: 24rpx;
  height: auto;
}
.textarea_burden {
  min-height: 96rpx;
}
.textarea_describe {
  min-height: 192rpx;
}
.submit_btn {
  margin-top: 32rpx;
}
</style>
