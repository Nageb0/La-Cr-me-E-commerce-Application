import api from "../axiosApi";

export const googleCallback = async (accessToken) => {
  const res = await api.get("/auth/google/callback", {
    params: { access_token: accessToken },
  });

  return res.data;
};