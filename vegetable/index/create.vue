<template>
  <view class="container">
    <uni-section titleFontSize="16px" title="样品" type="line"></uni-section>
    <view v-if="imageUrl" style="position: relative">
      <image class="image" :src="imageUrl" mode="aspectFill"></image>
      <view class="clear" @click="clear">
        <uni-icons type="clear" size="12"></uni-icons>
      </view>
    </view>
    <uni-file-picker fileMediatype="image" limit="1" :auto-upload="false" @select="select" v-else />
    <uni-section titleFontSize="16px" title="菜谱名称" type="line"></uni-section>
    <view class="name"><input type="text" v-model="formData.name" placeholder="请设置菜谱名称" /></view>
    <uni-section titleFontSize="16px" title="用料" type="line"></uni-section>
    <textarea
      class="textarea textarea_burden"
      v-model="formData.burden"
      placeholder="请输入用料,多个用料之间通过'+'分开"
    ></textarea>
    <uni-section titleFontSize="16px" title="制作过程" type="line"></uni-section>
    <textarea class="textarea textarea_describe" v-model="formData.describe" placeholder="请输入制作过程"></textarea>
    <view v-if="!currentID">
      <uni-section titleFontSize="16px" title="选择分类" type="line"></uni-section>
      <uni-data-select
        v-model="formData.category"
        :localdata="range"
        @change="change"
        placeholder="请选择分类"
      ></uni-data-select>
    </view>
    <button @click="submitForm" type="primary" class="submit_btn">提交</button>
  </view>
</template>

<script setup>
import { ref, reactive, markRaw } from "vue";
import { REFRESHDATA } from "@/common/bus";
import { onLoad } from "@dcloudio/uni-app";
import { transformUrl } from "@/utils/url";
import { storeToRefs } from "pinia";
import { useMarketStore } from "@/store/market";

const marketStore = useMarketStore();
const { foods } = storeToRefs(marketStore);

let file = markRaw();

const formData = reactive({ name: "", burden: "", describe: "", category: "" });
const imageUrl = ref("");
const oldImageUrl = ref("");
const currentID = ref("");

const range = ref([
  { value: "川味麻辣风", text: "川味麻辣风" },
  { value: "时蔬素菜", text: "时蔬素菜" },
  { value: "家常小炒", text: "家常小炒" },
  { value: "汤品 主食", text: "汤品 主食" },
]);

const select = (e) => {
  file = e.tempFiles[0];
};

const change = (e) => {
  formData.category = e;
};

const addFood = (image) => {
  uni.request({
    url: "/addFood",
    method: "PUT",
    data: {
      name: formData.category,
      foods: [
        {
          name: formData.name,
          describe: formData.describe,
          burden: formData.burden,
          image,
        },
      ],
    },
    success: (res) => {
      uni.$emit(REFRESHDATA);
      uni.switchTab({
        url: "/pages/index/index",
      });
    },
  });
};

const updateFood = (image) => {
  uni.request({
    url: "/updateFood",
    method: "PATCH",
    data: {
      category: formData.category,
      id: currentID.value,
      name: formData.name,
      describe: formData.describe,
      burden: formData.burden,
      image: image,
      oldImage: oldImageUrl.value,
    },
    success: (res) => {
      uni.$emit(REFRESHDATA);
      uni.switchTab({
        url: "/pages/index/index",
      });
    },
  });
};

const uploadImage = (file) => {
  uni.uploadFile({
    url: "/uploadImage", // 替换为你的 Nest.js 上传接口地址
    filePath: file.path, // 文件路径
    name: "file", // 后端接收文件的字段名
    dataType: "json",
    success(res) {
      const data = JSON.parse(res.data);
      if (!currentID.value) {
        addFood(data.data);
      } else {
        updateFood(data.data);
      }
    },
    fail(err) {
      console.error("上传失败:", err);
    },
  });
};

const updateFoodWithoutImage = () => {
  uni.request({
    url: "/updateFoodWithoutImage",
    method: "PATCH",
    data: {
      category: formData.category,
      id: currentID.value,
      name: formData.name,
      describe: formData.describe,
      burden: formData.burden,
    },
    success: (res) => {
      uni.$emit(REFRESHDATA);
      uni.switchTab({
        url: "/pages/index/index",
      });
    },
  });
};

const submitForm = () => {
  if (!file && !imageUrl.value) {
    uni.showToast({
      title: "请上传图片",
      icon: "none",
    });
    return;
  }

  if (!formData.name) {
    uni.showToast({
      title: "请输入菜谱名称",
      icon: "none",
    });
    return;
  }

  if (!formData.describe) {
    uni.showToast({
      title: "请输入操作步骤",
      icon: "none",
    });
    return;
  }

  if (!formData.burden) {
    uni.showToast({
      title: "请输入配料",
      icon: "none",
    });
    return;
  }

  if (!formData.category && !currentID) {
    uni.showToast({
      title: "请选择菜谱分类",
      icon: "none",
    });
    return;
  }

  // 校验文件大小（限制为小于 5MB）
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file && file.size > maxSize) {
    uni.showToast({
      title: "图片大小不能超过 5MB",
      icon: "none",
    });
    return;
  }

  if (imageUrl.value) {
    //未新上传图片
    updateFoodWithoutImage();
  } else {
    uploadImage(file);
  }
};

const clear = () => {
  imageUrl.value = "";
};

onLoad((options) => {
  if (options.id) {
    currentID.value = options.id;
    const food = foods.value.find((o) => o._id === options.id);
    formData.name = food.name;
    formData.burden = food.burden;
    formData.describe = food.describe;
    formData.category = options.category;
    imageUrl.value = transformUrl(food.image);
    oldImageUrl.value = food.image;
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
