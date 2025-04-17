export const transformUrl = (url) => {
  let baseUrl = "";
  if (process.env.NODE_ENV === "development") {
    baseUrl = "https://wen.caowj.top";
  } else {
    baseUrl = "https://wen.caowj.top";
  }
  return baseUrl + url;
};
