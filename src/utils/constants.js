export const CORSPROXY_API_KEY = "https://corsproxy.io/?key=2d6f81c0&url=";

export const withCorsProxy = (url) => {
  return `${CORSPROXY_API_KEY}${encodeURIComponent(url)}`;
};

export const LOGO_IMG =
  "https://graphicsfamily.com/wp-content/uploads/edd/2021/06/Editable-Photoshop-Food-Logo-Design-PNG-Transparent.png";

export const RESTAURANT_LIST_API = withCorsProxy(
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.38430&lng=78.45830",
);

export const RESTAURANT_CLOUDINARY_IMG = withCorsProxy(
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/",
);
