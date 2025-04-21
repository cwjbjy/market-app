let baseUrl = '';
if (process.env.NODE_ENV === 'development') {
  baseUrl = 'http://127.0.0.1:9000/api/market';
} else {
  baseUrl = 'https://wen.caowj.top/api/market';
}

// 拦截器配置
const httpInterceptor = {
  // 拦截前触发
  invoke(options: { url: string }) {
    // 添加
    options.url = baseUrl + options.url;
    // 添加 token 请求头标识
    // options.header.Authorization = `Bearer ${token}`
  },
};

export const requestInterceptor = {
  install() {
    // 拦截 request 请求
    uni.addInterceptor('request', httpInterceptor);
    // 拦截 uploadFile 文件上传
    uni.addInterceptor('uploadFile', httpInterceptor);
  },
};
