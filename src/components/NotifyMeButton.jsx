import { FaBell } from "react-icons/fa";

export default function NotifyMeButton() {
  return (
    <button className=" w-full dark:shadow-[0_0_35px_rgba(255,135,209,0.5)] flex gap-3 justify-center items-center p-3 mt-0 md:mt-3 bg-lightt text-white dark:text-dark-color dark:bg-linear-to-r dark:from-[#ff87d1] dark:to-[#ffe168] rounded-2xl font-semibold text-[12px] md:text-[15px] lg:text-[17px] xl:text-[25px] ">
      <FaBell className="text-whitee dark:text-dark-color" />
      Notify me !
    </button>
  );
}
