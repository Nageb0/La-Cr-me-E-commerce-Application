import { Link } from "react-router-dom";
import mecro from "../assets/Log&regs/Signup-amico.svg";

export default function CreateAccount({show, setShow}) {
  return (
    <div className="m-3 min-w-[230px] sm:w-[380px] md:w-[420px] lg:w-[450px] xl:w-[600px] xl:h-[650px] relative z-10 backdrop-blur-sm bg-[#93a862]/70 border border-white/30 shadow-lg rounded-2xl shadow-black/5 dark:bg-dark-color/95 text-center">
      <div className="flex flex-col justify-center items-center gap-3 lg:px-10 xl:px-14 p-3">
        <h3 className="w-full text-2xl sm:text-3xl md:text-[34px] lg:text-[40px] xl:text-[50px] text-whitee font-bold border-b-2 border-whitee/45  pb-7">
          Create Account
        </h3>

        <div className="flex flex-col items-center gap-6">
          <img
            src={mecro}
            alt="sign up mecro"
            className="w-[90px] h-[90px] sm:w-24 sm:h-24 md:w-[102px] md:h-[102px] xl:w-[280px] xl:h-[280px] object-contain"
          />
          <p className="text-whitee font-semibold text-[13px] sm:text-[14px] lg:text-[15px] xl:text-[18px]">
            When you create an account, you will earn points in your wallet to
            be used, save more than one address, and tracking your orders
          </p>
          <button
          onClick={() => setShow(!show)}
            type="button"
            className="w-full cursor-pointer text-[20px] mt-1 bg-whitee p-1.5 xl:p-3 font-bold border-2 border-whitee/45 rounded-[10px] text-[#93a862]"
          >
          Create Account
          </button>
        </div>
      </div>
    </div>
  );
}