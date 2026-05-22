// 定义请求配置类型
interface RequestConfig {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'OPTIONS' | 'HEAD' | 'CONNECT' | 'TRACE';
  data?: any;
  params?: any; // URL 参数 (uni.request 本身不支持 params，需手动处理)
  header?: Record<string, string>;
  showLoading?: boolean;
  responseType?: 'arraybuffer' | 'text' | 'json';
  [key: string]: any; // 允许其他自定义属性
}

// 定义响应数据结构（根据后端接口约定调整）
interface ResponseData<T = any> {
  code: number;
  msg: string;
  data: T;
}

// 创建请求实例
class Request {
  // 核心请求方法
  request<T = any>(config: RequestConfig): Promise<T> {
    // 合并配置
    const mergedConfig: RequestConfig = {
      method: 'GET',
      showLoading: false,
      ...config,
      header: { ...config.header },
    };

    // 处理 URL 参数（手动拼接）
    if (mergedConfig.params) {
      const paramsString = Object.keys(mergedConfig.params)
        .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(mergedConfig.params[key])}`)
        .join('&');
      mergedConfig.url += `?${paramsString}`;
      delete mergedConfig.params;
    }

    // 显示 Loading
    if (mergedConfig.showLoading) {
      uni.showLoading({ title: '加载中...', mask: true });
    }

    // 发送请求
    return new Promise((resolve, reject) => {
      uni.request({
        url: mergedConfig.url,
        method: mergedConfig.method,
        data: mergedConfig.data,
        header: mergedConfig.header,
        responseType: mergedConfig.responseType,
        success: async (res) => {
          try {
            const data = res.data as ResponseData<T>;

            resolve(data.data);
          } catch (err) {
            reject(err);
          }
        },
        fail: (err) => {
          reject(new Error(`网络错误: ${err.errMsg}`));
        },
        complete: () => {
          // 关闭 Loading
          if (mergedConfig.showLoading) {
            uni.hideLoading();
          }
        },
      });
    });
  }

  get<T>(url: string, options?: Record<string, any>): Promise<T> {
    return this.request({ method: 'GET', url, params: options?.params, showLoading: options?.showLoading });
  }

  delete<T>(url: string, options?: Record<string, any>): Promise<T> {
    return this.request({ method: 'DELETE', url, data: options?.data, params: options?.params, showLoading: options?.showLoading });
  }

  post<T>(url: string, options?: Record<string, any>): Promise<T> {
    return this.request({ method: 'POST', url, data: options?.data, showLoading: options?.showLoading });
  }

  put<T>(url: string, options?: Record<string, any>): Promise<T> {
    return this.request({ method: 'PUT', url, data: options?.data, showLoading: options?.showLoading });
  }
}

// 创建实例并配置拦截器
const http = new Request();

export default http;
