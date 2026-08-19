import api from "../axiosApi";

export const getProducts = async (page, pageSize, filtersIds = []) => {
  let final = {
    total: 0,
    data: [],
  };
  await api
    .get("/products", {
      params: {
        populate: "*",
        pagination: {
          page,
          pageSize,
        },
       filters: {
  $or: [
    {
      category: {
        documentId: { $in: filtersIds },
      },
    },
    {
      subcategory: {
        documentId: { $in: filtersIds },
      },
    },
  ],
}
      },
    })
    .then((res) => {
      final = {
        total: res.data.meta.pagination.total,
        data: res.data.data,
      };
      
    });

  return final;
};
