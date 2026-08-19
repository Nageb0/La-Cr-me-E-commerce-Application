import api from "../axiosApi";

export const LoginUser = async (values) => {
  const res = await api.post("/auth/local", {
    identifier: values.email,
    password: values.password,
  });

  return res.data;
};
