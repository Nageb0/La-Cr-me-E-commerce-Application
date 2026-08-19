import { ErrorMessage, Field, Form, Formik } from "formik";
import { FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import useSignUp from "../hooks/useSignUp";
import Loading from "./Loading";
import useGoogleAuth from "../hooks/UseGoogleAuth";
import { Eye, EyeOff } from "lucide-react";

export default function SignUp() {
  const {
    loading,
    show,
    setShow,
    message,
    error,
    setError,
    validationSchema,
    handleSubmit,
  } = useSignUp();
    const {loginWithGoogle} = useGoogleAuth()
  return (
    <div className="m-3 min-w-[230px] sm:w-[380px] md:w-[420px] lg:w-[450px] xl:w-[600px] xl:min-h-[650px] relative z-10 backdrop-blur-sm bg-[#93a862]/70 border border-white/30 shadow-lg rounded-2xl shadow-black/5 dark:bg-dark-color/95 text-center">
      <Formik
        initialValues={{ username: "", email: "", password: "" , phone: ""}}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className="flex flex-col justify-center items-center gap-3 lg:px-10 xl:px-14 p-3">
          <h3 className="w-full text-2xl sm:text-3xl md:text-[34px] lg:text-[40px] xl:text-[50px] text-whitee font-bold border-b-2 border-whitee/45  pb-7">
            Sign Up
          </h3>

          <div className="w-full flex flex-col justify-center items-start p-3 gap-3">
            <span className="px-3 text-whitee sm:text-[17px] md:text-[18px] xl:text-[20px]">User Name *</span>
            <Field
              type="text"
              name="username"
              placeholder="enter your username "
              className="w-full px-4 h-8 sm:h-9 md:h-10 lg:h-10 xl:h-13 bg-whitee text-[#93a862] border-2 placeholder:xl:text-[18px] placeholder:text-[13px] placeholder:text-[#69822e]/60 border-whitee/75 xl:rounded-4xl rounded-2xl "
            />
            <ErrorMessage
              name="username"
              component={"span"}
              className="text-red-500 font-semibold text-[16px] bg-whitee/70 px-3 rounded-3xl"
            />
            <span className="px-3 text-whitee sm:text-[17px] md:text-[18px] xl:text-[20px]">Phone *</span>
            <Field
              type="text"
              name="phone"
              placeholder="enter your phone Number "
              className="w-full px-4 h-8 sm:h-9 md:h-10 lg:h-10 xl:h-13 bg-whitee text-[#93a862] border-2 placeholder:xl:text-[18px] placeholder:text-[13px] placeholder:text-[#69822e]/60 border-whitee/75 xl:rounded-4xl rounded-2xl "
            />
            <ErrorMessage
              name="phone"
              component={"span"}
              className="text-red-500 font-semibold text-[16px] bg-whitee/70 px-3 rounded-3xl"
            />
            <span className="px-3 text-whitee sm:text-[17px] md:text-[18px] xl:text-[20px]">Email *</span>
            <Field
              type="email"
              name="email"
              placeholder="enter your email "
              className="w-full px-4 h-8 sm:h-9 md:h-10 lg:h-10 xl:h-13 bg-whitee text-[#93a862] border-2 placeholder:xl:text-[18px] placeholder:text-[13px] placeholder:text-[#69822e]/60 border-whitee/75 xl:rounded-4xl rounded-2xl "
            />
            <ErrorMessage
              name="email"
              component={"span"}
              className="text-red-500 font-semibold text-[16px] bg-whitee/70 px-3 rounded-3xl"
            />
            <span className="px-3 text-whitee sm:text-[17px] md:text-[18px] xl:text-[20px]">Password *</span>
            <div className="flex w-full relative">
              <Field
                type={show ? "text" : "password"}
                name="password"
                placeholder="enter your password"
                className="w-full px-4 h-8 sm:h-9 md:h-10 lg:h-10 xl:h-13 bg-whitee text-[#93a862] border-2 placeholder:xl:text-[18px] placeholder:text-[13px] placeholder:text-[#69822e]/60 border-whitee/75 xl:rounded-4xl rounded-2xl "
              />

              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => setShow(!show)}
              >
                {show ? (
                  <Eye className="text-[#93a862] stroke-2 w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 xl:w-8 xl:h-8 " />
                ) : (
                  <EyeOff className="text-[#93a862] w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 xl:w-8 xl:h-8 stroke-2" />
                )}
              </button>
            </div>
            <ErrorMessage
              name="password"
              component={"div"}
              className="text-red-500 font-semibold bg-whitee/70 px-3 text-[16px] rounded-3xl"
            />
            <button
              type="submit"
              className="w-full cursor-pointer text-[20px] mt-1 text-whitee p-1.5 xl:p-3 font-bold border-2 border-whitee/45 rounded-[10px] transition duration-150 ease-in  bg-[#69822e] hover:bg-[#93a862]"
            >
              {loading ? <Loading /> : "Sign Up"}
            </button>
            <div className="w-full flex flex-col justify-center items-center gap-4">
              <p className="text-[13px] sm:text-[14px] lg:text-[15px] xl:text-[20px]">
                or continue with
              </p>
              <div className="flex w-full justify-center gap-3 items-center">
                <button
                  type="button"
                    onClick={loginWithGoogle}
                  className="bg-whitee cursor-pointer w-20 h-10 sm:w-22 sm:h-9 md:w-24 md:h-10 lg:w-24 lg:h-10 xl:w-32 xl:h-14 rounded-[10px] flex justify-center items-center px-3"
                >
                  <FcGoogle className="w-full h-full p-3" />
                </button>
                <button
                  type="button"
                  className="bg-whitee cursor-pointer w-20 h-10 sm:w-22 sm:h-9 md:w-24 md:h-10 lg:w-24 lg:h-10 xl:w-32 xl:h-14 rounded-[10px] flex justify-center items-center  px-3"
                >
                  <FaFacebookF className=" text-blue-950 w-full h-full p-3" />
                </button>
              </div>
              <p className="text-[13px] sm:text-[14px] lg:text-[15px] xl:text-[20px] text-white/95">
                Back to
                <Link
                  to={"/"}
                  className="ml-1 text-whitee text-[15px] sm:text-[16px] lg:text-[17px] xl:text-[22px] font-bold cursor-pointer hover:underline"
                >
                  Home
                </Link>
                ?
              </p>
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  );
}