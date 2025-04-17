// #ifdef VUE3
import { createSSRApp } from 'vue'
import * as Pinia from 'pinia';
import store from './store'
import App from './App.vue'
import { routeInterceptor, requestInterceptor } from './interceptors'
export function createApp() {
  const app = createSSRApp(App)
  app.use(routeInterceptor)
  app.use(requestInterceptor)
  app.use(store);
  return {
    app,
    Pinia, // 此处必须将 Pinia 返回
  }
}
// #endif