import { useNavigate } from "react-router-dom";

export default function ButtonOrder() {
   const navigate = useNavigate();
  return (
    <div className="w-full cursor-pointer p-4">
        <button onClick={() => navigate("/menu")} className=" cursor-pointer w-full md:w-42 lg:w-44 xl:w-60 p-4 mt-0 md:mt-3 hover:rotate-12 duration-300 transition-transform bg-[#752c37] text-white dark:text-dark-color dark:bg-linear-to-r dark:from-[#ff87d1] dark:to-[#ffe168]  rounded-2xl font-semibold text-[12px] md:text-[15px] lg:text-[17px] xl:text-[25px] ">Order now!</button>
    </div>
  )
}
