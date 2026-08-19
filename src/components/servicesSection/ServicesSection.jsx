// import BgImg from "../../assets/ServiseImg.png";
import BgImg from "../../assets/ServiseSection/test.png";
import { useDarkMode } from "../../Store/store";
import UiUl from "./UiUl";

export default function ServicesSection() {
  const {value : isDark} = useDarkMode()
  return (
    <section className="w-full bg-whitee dark:bg-dark-color py-24">
      
      {/* background wrapper */}
      <div className="relative mx-auto  dark:bg-lark-color bg-[#a93b4b]  max-w-[1400px] min-h-[750px] rounded-3xl overflow-hidden flex items-center justify-center">

        {/* background image */}
        <img
          src={BgImg}
          alt="Background"
          className="absolute w-full h-full object-cover"
        />

        {/* overlay خفيف */}
        <div className="absolute inset-0 bg-white/4" />

        {/* white card */}
        <div className="relative z-10 bg-whitee/80 dark:bg-dark-color/95  rounded-3xl px-6 md:px-16 py-10 md:py-14
                       w-[85%] md:w-[70%] md:max-w-[1100px] text-center">

          {/* title */}
          <div className="mb-10">
            <span className="block text-[18px]  text-[#8d5159] dark:text-dark-font font-medium  mb-2">
              Experience the Art of Dessert Excellence
            </span>

            <h2 className={`${isDark ? 'gradient-short-text' : 'text-[#8b313c]'} capitalize font-heroSectionFrist text-[33px] md:text-[42px] md:leading-[50px] font-semibold`}>
              Why To Choose La Crème?
            </h2>
          </div>
          <div className={`${isDark ? 'border-gradient' : 'bg-[#894b53]'}  p-px rounded-xl bg-size-[200%_200%] `}></div>
          {/* items */}
          <UiUl />

        </div>
      </div>
    </section>
  );
}
