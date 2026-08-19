import api from "../axiosApi";

export const getUserReview = async (userId, productId) => {
  const res = await api.get("/reviews", {
    params: {
      "filters[users_permissions_user][id][$eq]": userId,
      "filters[product][id][$eq]": productId,
      populate: "*",
    },
  });
  return res.data;

};

export const createReview = async (rating, comment , userId, productId) => {
  const res = await api.post("/reviews", {
    data: {
      rating,
      comment,
      users_permissions_user: userId,
      product: productId,
    },
  });
  return res.data;
};

export const updateReview = async (reviewId, rating , comment) => {
    const res = await api.put(`/reviews/${reviewId}` , {
        data : {
            rating,
            comment
        }
    })
    return res.data ;
};

export const productReview = async (productId) => {
  const res = await api.get("/reviews" , {params : {
     "filters[product][documentId][$eq]": productId,
      populate: "*",
  }});
  return res.data;
}
