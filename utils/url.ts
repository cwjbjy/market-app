export const transformUrl = (url) => {
  let baseUrl = "";
  if (process.env.NODE_ENV === "development") {
    baseUrl = "http://127.0.0.1:9000";
  } else {
    baseUrl = "https://uni-api.caowj.top";
  }
  return baseUrl + url;
};
