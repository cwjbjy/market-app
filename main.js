// #ifdef VUE3
import * as Pinia from 'pinia';
import { createSSRApp } from 'vue';

import App from './App.vue';
import { routeInterceptor, requestInterceptor } from './interceptors';
import store from './store';
export function createApp() {
  const app = createSSRApp(App);
  app.use(routeInterceptor);
  app.use(requestInterceptor);
  app.use(store);
  return {
    app,
    Pinia, // 此处必须将 Pinia 返回
  };
}
// #endif
