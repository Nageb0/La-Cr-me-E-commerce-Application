import api from "../axiosApi";

export const productDetails = async (productId) => {
  const res = await api.get(`/products/${productId}?populate=*`);
  return res.data;
};
