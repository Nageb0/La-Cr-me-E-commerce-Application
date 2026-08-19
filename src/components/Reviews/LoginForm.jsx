import { useDarkMode } from "../../Store/store";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Eye, EyeOff} from "lucide-react";
import Loading from "../Loading";
import { Link } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useState } from "react";
import useLogin from "../../hooks/useLogin";
import useGoogleAuth from "../../hooks/UseGoogleAuth";

export default function LoginForm() {
    const { value: isDark } = useDarkMode();
    const { loading, handleSubmit, intialSchema } = useLogin();
  const { loginWithGoogle } = useGoogleAuth();
    const [show, setShow] = useState(false);
  return (
    <div>
        <Formik
          validationSchema={intialSchema}
          onSubmit={handleSubmit}
          initialValues={{ email: "", password: "", rememberMe: true }}
        >
          <div className="w-full">
            <Form className="flex flex-col gap-4 w-full">
              
              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <span className={`${isDark ? `gradient-short-text` : `text-whitee`} text-[#a93b4b] text-sm font-medium`}>Email *</span>
                <Field
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full px-4 h-11 bg-white text-[#93a862] border border-white/75 rounded-xl placeholder:text-[#69822e]/60 placeholder:text-sm text-sm focus:outline-none"
                />
                <ErrorMessage
                  name="email"
                  component="span"
                  className="text-red-300 text-xs bg-white/20 px-3 py-1 rounded-lg"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <span className="text-white text-sm font-medium">Password *</span>
                <div className="relative flex w-full">
                  <Field
                    type={show ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    className="w-full px-4 h-11 bg-white text-[#93a862] border border-white/75 rounded-xl placeholder:text-[#69822e]/60 placeholder:text-sm text-sm focus:outline-none"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    onClick={() => setShow(!show)}
                  >
                    {show ? (
                      <Eye className="text-[#93a862] w-5 h-5" />
                    ) : (
                      <EyeOff className="text-[#93a862] w-5 h-5" />
                    )}
                  </button>
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-300 text-xs bg-white/20 px-3 py-1 rounded-lg"
                />
              </div>

              {/* Remember me & Forgot */}
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 text-white text-sm cursor-pointer">
                  <Field
                    type="checkbox"
                    name="rememberMe"
                    className="w-4 h-4"
                  />
                  Remember me
                </label>
                
                 <button className=" text-[13px] lg:text-[15px] xl:text-[18px] text-white hover:text-white/80 underline">
                    <a
                      href="/forget-password"
                      className=" text-[13px] lg:text-[15px] xl:text-[18px] text-white hover:text-white/80 underline"
                    >
                      Forgot your password?
                    </a>
                  </button>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full h-11 cursor-pointer text-white font-bold border border-white/40 rounded-xl bg-[#69822e] hover:bg-[#93a862] transition duration-150 text-sm mt-1"
              >
                {loading ? <Loading /> : "Login"}
              </button>

              {/* Social */}
              <div className="flex flex-col items-center gap-3 mt-1">
                <p className="text-white/80 text-sm">or continue with</p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={loginWithGoogle}
                    className="bg-white cursor-pointer w-16 h-10 rounded-xl flex justify-center items-center"
                  >
                    <FcGoogle className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    className="bg-white cursor-pointer w-16 h-10 rounded-xl flex justify-center items-center"
                  >
                    <FaFacebookF className="text-blue-950 w-5 h-5" />
                  </button>
                </div>
                <p className="text-white/90 text-sm">
                  Back to{" "}
                  <Link
                    to="/"
                    className="text-white font-bold hover:underline"
                  >
                    Home
                  </Link>
                  ?
                </p>
              </div>
            </Form>
          </div>
        </Formik>
    </div>
  )
}
