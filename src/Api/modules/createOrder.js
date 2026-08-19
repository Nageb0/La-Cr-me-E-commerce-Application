import api from "../axiosApi";

export const createOrder = async (orderData) => {
  const res = await api.post("/orders", {
    data: orderData,
  });

  return res.data.data;
};