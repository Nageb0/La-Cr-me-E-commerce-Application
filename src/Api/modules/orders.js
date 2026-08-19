import api from "../axiosApi";

export const MyOrders = async () => {
  const res = await api.get("/orders", {
    params: {
      sort: ["createdAt:desc"],
      populate: {
        order_items: {
          populate: {
            product: {
              populate: ["img"],
            },
          },
        },
      },
    },
  });

  return res.data.data;
};