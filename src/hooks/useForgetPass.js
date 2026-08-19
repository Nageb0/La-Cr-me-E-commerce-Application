import { useState } from "react";
import { ShopRepo } from "../Api/ShopRepo";
import * as Yup from "yup";

export default function useForgetPass() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleForgetPass = async (values) => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await ShopRepo.Forget_Pass(values);
      setSuccess("If an account exists, a reset link has been sent");
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.error?.message ||
          "Something went wrong, please try again"
      );
    } finally {
      setLoading(false);
    }
  };

  const intialSchema = Yup.object({
    email: Yup.string()
      .required("Please enter your email")
      .email("The email is incorrect"),
  });

  return { intialSchema, handleForgetPass, loading, error, success };
}