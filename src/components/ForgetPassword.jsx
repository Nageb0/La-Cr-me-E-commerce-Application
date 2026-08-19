import { ErrorMessage, Field, Form, Formik } from "formik";
import { Link } from "react-router-dom";
import BgImg from "../assets/Log&regs/forgetPass.png";
import useForgetPass from "../hooks/useForgetPass";

export default function ForgetPassword() {
  const { intialSchema, handleForgetPass, loading, error, success } =
    useForgetPass();

  return (
    <section className="w-full h-screen flex justify-center items-center bg-whitee dark:bg-dark-color">
      <div className="relative mx-auto dark:bg-lark-color w-full min-h-screen sm:h-screen md:min-h-[750px] flex items-center justify-center">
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
          validationSchema={intialSchema}
          onSubmit={handleForgetPass}
          initialValues={{ email: "" }}
        >
          <div className="m-3 w-[330px] lg:w-[450px] xl:w-[600px] relative z-10 backdrop-blur-sm bg-white/5 border border-white/30 shadow-lg rounded-2xl shadow-black/5 dark:bg-dark-color/95 text-center">
            <Form className="flex flex-col justify-center items-center gap-3 lg:px-10 xl:px-14 p-3">
              <h3 className="w-full text-2xl lg:text-[40px] xl:text-[50px] text-whitee font-bold border-b-2 border-whitee/45 pb-7">
                Forget Password
              </h3>

              <div className="w-full flex flex-col justify-center items-start p-3 gap-3">
                <p className="text-whitee text-center w-full xl:text-[18px] mb-4">
                  Enter your email and we will send you a link to reset your
                  password
                </p>

                <span className="px-3 text-whitee xl:text-[20px]">Email *</span>
                <Field
                  type="email"
                  name="email"
                  placeholder="enter your email"
                  className="w-full px-4 h-8 lg:h-10 xl:h-[52px] bg-whitee text-[#943442] border-2 placeholder:xl:text-[18px] placeholder:text-[13px] placeholder:text-lightt/60 border-whitee/75 xl:rounded-4xl rounded-2xl"
                />
                <ErrorMessage
                  name="email"
                  component={"span"}
                  className="text-red-500 font-semibold text-[16px] bg-whitee/70 px-3 rounded-3xl"
                />

                {/* Success Message */}
                {success && (
                  <div className="w-full bg-green-500/20 border border-green-500 text-whitee p-3 rounded-lg text-center">
                    {success}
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
                  className="w-full text-[20px] mt-1 bg-whitee p-1.5 xl:p-3 font-bold border-2 border-whitee/45 rounded-[10px] text-lightt disabled:opacity-50"
                >
                  {loading ? "Sending ..." : "Send"}
                </button>

                <div className="w-full flex justify-center mt-4">
                  <Link
                    to="/login"
                    className="text-whitee text-[15px] lg:text-[17px] xl:text-[20px] hover:underline"
                  >
                    Lets Back To Login
                  </Link>
                </div>
              </div>
            </Form>
          </div>
        </Formik>
      </div>
    </section>
  );
}
