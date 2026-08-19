import api from "../axiosApi";

export const resetPass = async (code , values) => {
 const res = await api.post("/auth/reset-password", {
    code: code,
    password: values.password,
    passwordConfirmation: values.passwordConfirmation,
  });
  return res ;
};
