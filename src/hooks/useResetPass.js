import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ShopRepo } from "../Api/ShopRepo";
import * as yup from "yup";

export default function useResetPass() {
  const [show, setShow] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [searchParam] = useSearchParams();
  const code = searchParam.get("code");

  const handleResetSubmit = async (values) => {
    console.log(code, values)
    if (loading || !code) return;
    setLoading(true);
    setMessage("");
    setError("");
    await ShopRepo.Reset_Pass(code , values)
      .then((res) => {
        setMessage("The password was successfully changed");
        console.log(res)
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      })
      .catch((err) => {
        console.log(err)
        setError("Password change failed. Try again");
      })
      .finally(() => setLoading(false));
  };

  const FormSchema = yup.object({
    password: yup
      .string()
      .required("Password required")
      .min(6, "The password must be at least 6 characters long"),
    passwordConfirmation: yup
      .string()
      .required("Password confirmation required")
      .oneOf([yup.ref("password"), null], "The passwords do not match"),
  });

  return {
    handleResetSubmit,
    FormSchema,
    code,
    show,
    setShow,
    showConfirm,
    setShowConfirm,
    loading,
    message,
    error,
  };
}
