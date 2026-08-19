import { useState } from "react";
import { ShopRepo } from "../Api/ShopRepo";
import toast from "react-hot-toast";
import * as yup from 'yup'
import { useAuthStore } from "../Store/authStore";
import { useNavigate } from "react-router-dom";

export default function useLogin() {
  const [users, setUsers] = useState();
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  const Login = async (values) => {
    setLoading(true);
    await ShopRepo.Login_User(values)
      .then((res) => {
        console.log(res);
       
         //  نحفظ الـ token + user معاً في الـ store والـ storage
        setAuth(res.user, res.jwt, values.rememberMe);

        // بعد الـ login نرجع للـ Home
        navigate("/");

        toast.success('welcome'  +  res.user.username)
      }).catch((error) => {
        const message =
  error.response?.data?.error?.message ||
  "There is something wrong";
        toast.error(message);
      }).finally(() => {
        setLoading(false);
      });
  };

    const handleSubmit = (values) => {
    Login(values);
  };

  const intialSchema = yup.object({
    email: yup.string().required().email(),
    password: yup.string().required()
  });

  return { users ,setUsers, loading, Login , handleSubmit , intialSchema};
}
