import api from "../axiosApi";

export const createOrderItems = async (items) => {
  const requests = items.map((item) =>
    api.post("/order-items", {
      data: item,
    })
  );

  return await Promise.all(requests);
};