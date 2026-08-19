import api from "../axiosApi";

export const forgetPassword = async (values) => {
  const res = await api.post("/auth/forgot-password", {
    email: values.email,
  });
  return res;
};
