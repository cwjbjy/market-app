export const transformUrl = (url: string) => {
  let baseUrl = '';
  if (process.env.NODE_ENV === 'development') {
    baseUrl = 'http://127.0.0.1:9001';
  } else {
    baseUrl = 'https://cookbook.caowj.top';
  }
  return baseUrl + url;
};
