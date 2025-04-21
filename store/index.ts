import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';

const store = createPinia();

// #ifdef H5
store.use(piniaPluginPersistedstate); // 使用持久化插件
// #endif

export default store;
