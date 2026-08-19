import { ErrorMessage, Field, Form, Formik } from "formik";
import BgImg from "../assets/Log&regs/forgetPass.png";
import { Eye, EyeOff } from "lucide-react";
import useResetPass from "../hooks/useResetPass";

export default function ResetPassword() {
  const {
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
  } = useResetPass();


    return (
    <section className="w-full h-screen flex justify-center items-center bg-whitee dark:bg-dark-color">
      <div className="relative mx-auto dark:bg-lark-color w-full h-screen min-h-[750px] flex items-center justify-center">
        {/* background image */}
        <img
          src={BgImg}
          alt="Background"
          className="absolute w-full h-full object-cover"
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-black/30" />

        {/* white card */}
        <Formik
          validationSchema={FormSchema}
          onSubmit={handleResetSubmit}
          initialValues={{ password: "", passwordConfirmation: "" }}
        >
          <div className="m-3 w-[330px] lg:w-[450px] xl:w-[600px] relative z-10 backdrop-blur-sm bg-white/5 border border-white/30 shadow-lg rounded-2xl shadow-black/5 dark:bg-dark-color/95 text-center">
            <Form className="flex flex-col justify-center items-center gap-3 lg:px-10 xl:px-14 p-3">
              <h3 className="w-full text-2xl lg:text-[40px] xl:text-[50px] text-whitee font-bold border-b-2 border-whitee/45 pb-7">
                Reset Password
              </h3>

              <div className="w-full flex flex-col justify-center items-start p-3 gap-3">
                <p className="text-whitee text-center w-full xl:text-[18px] mb-4">
                 Enter the new password
                </p>

                {/* Password Field */}
                <span className="px-3 text-whitee xl:text-[20px]">
                 new password *
                </span>
                <div className="flex w-full relative">
                  <Field
                    type={show ? "text" : "password"}
                    name="password"
                    placeholder="enter new password"
                    className="w-full px-4 h-8 lg:h-10 xl:h-13 bg-whitee text-[#943442] border-2 placeholder:xl:text-[18px] placeholder:text-[13px] placeholder:text-[#a93b4b]/60 border-whitee/75 xl:rounded-4xl rounded-2xl"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    onClick={() => setShow(!show)}
                  >
                    {show ? (
                      <Eye className="text-[#943442] stroke-2 w-5 h-5 xl:w-8 xl:h-8" />
                    ) : (
                      <EyeOff className="text-[#943442] w-5 h-5 xl:w-8 xl:h-8 stroke-2" />
                    )}
                  </button>
                </div>
                <ErrorMessage
                  name="password"
                  component={"span"}
                  className="text-red-500 font-semibold text-[16px] bg-whitee/70 px-3 rounded-3xl"
                />

                {/* Confirm Password Field */}
                <span className="px-3 text-whitee xl:text-[20px]">
                 Confirm password *
                </span>
                <div className="flex w-full relative">
                  <Field
                    type={showConfirm ? "text" : "password"}
                    name="passwordConfirmation"
                    placeholder="confirm password"
                    className="w-full px-4 h-8 lg:h-10 xl:h-13 bg-whitee text-[#943442] border-2 placeholder:xl:text-[18px] placeholder:text-[13px] placeholder:text-[#a93b4b]/60 border-whitee/75 xl:rounded-4xl rounded-2xl"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    onClick={() => setShowConfirm(!showConfirm)}
                  >
                    {showConfirm ? (
                      <Eye className="text-[#943442] stroke-2 w-5 h-5 xl:w-8 xl:h-8" />
                    ) : (
                      <EyeOff className="text-[#943442] w-5 h-5 xl:w-8 xl:h-8 stroke-2" />
                    )}
                  </button>
                </div>
                <ErrorMessage
                  name="passwordConfirmation"
                  component={"span"}
                  className="text-red-500 font-semibold text-[16px] bg-whitee/70 px-3 rounded-3xl"
                />

                {/* Success Message */}
                {message && (
                  <div className="w-full bg-green-500/20 border border-green-500 text-whitee p-3 rounded-lg text-center">
                    {message}
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="w-full bg-red-500/20 border border-red-500 text-whitee p-3 rounded-lg text-center">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full text-[20px] mt-1 bg-whitee p-1.5 xl:p-3 font-bold border-2 border-whitee/45 rounded-[10px] text-[#a93b4b] disabled:opacity-50"
                >
                  {loading ? "Saving the new password" : "Save password"}
                </button>
              </div>
            </Form>
          </div>
        </Formik>
      </div>
    </section>
  );
}


  
