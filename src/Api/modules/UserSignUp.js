import api from "../axiosApi";

export const UserSignUp = async (values) => {
  const registerRes = await api.post("/auth/local/register", {
    username: values.username,
    email: values.email,
    password: values.password,
  });

  const { jwt, user } = registerRes.data;

  const updateRes = await api.put(
    `/users/${user.id}`,
    { phone: values.phone },
    { headers: { Authorization: `Bearer ${jwt}` } },
  );

  return registerRes , updateRes;
};
