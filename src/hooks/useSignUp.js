import { useState } from "react";
import { ShopRepo } from "../Api/ShopRepo";
import * as yup from "yup";
import toast from "react-hot-toast";

export default function useSignUp() {
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = async (values) => {
    setLoading(true);
    await ShopRepo.SignUp_User(values)
      .then((res) => {
        console.log(res);
        toast.success("Sign Up success");
      })
      .catch((error) => {
        toast.error(error.response?.data?.error?.message);
      })
      .finally(() => setLoading(false));
  };

  const validationSchema = yup.object({
    username: yup.string().required("Username is required").min(3),
    email: yup.string().required("Email is required").email(),
    password: yup
      .string()
      .required("Password is required")
      .min(6, "At least 6 characters")
      .matches(/[a-z]/, "Must contain a lowercase letter")
      .matches(/[A-Z]/, "Must contain an uppercase letter")
      .matches(/[0-9]/, "Must contain a number")
      .matches(/[@$!%*?.-_&]/, "Must contain a special character"),
       phone: yup
      .string()
      .required("Phone is required")
      .matches(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
  });
  return {
    loading,
    show,
    setShow,
    message,
    error,
    setError,
    validationSchema,
    handleSubmit,
  };
}
