<template>
 <view>
	 <text>{{count}}</text>
	  <button @click="increment">按钮</button>
  </view>
</template>

 <script setup>
import { storeToRefs } from 'pinia';
import { useCounterStore } from '@/stores/counter'

const counterStore = useCounterStore()
const { count } = storeToRefs(counterStore);
const {increment} = counterStore

 </script>
