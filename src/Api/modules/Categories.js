import api from "../axiosApi";

export const getCategories = async () => {
  let final;
  await api
    .get("/categories", {
      params: { populate: "*" }
    })
    .then((res) => {
      final = res.data.data;
    });
  return final;
};
