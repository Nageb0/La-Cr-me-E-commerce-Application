import api from "../axiosApi";

export const getRelatedProducts = async (categoryId) => {
  const res = await api.get("/products", {
    params: {
      populate: "*",
      "filters[category][documentId][$eq]": categoryId,
    },
  });

  return res.data.data;
};