import test3 from "../../assets/test3.webp";
import test4 from "../../assets/test4.webp";
import test from "../../assets/test2.webp";
import { useDarkMode } from "../../Store/store";

export default function BannerSection() {
  const { value: isDark } = useDarkMode();
  return (
    <div className="w-full flex justify-center bg-whitee dark:bg-dark-color py-16 md:py-24">
      <section className="w-full max-w-6xl px-4 flex flex-col gap-10 container mx-auto  text-center">
        {/* Heading */}
        <div className="flex flex-col items-center gap-2.5">
          <p className="  text-[13px] md:text-sm tracking-[0.2em] uppercase dark:text-lark-font text-[#8d5159]">
            Crafting Desserts With Passion For Over 25 Years.
          </p>
          <h2
            className={`${isDark ? "gradient-text" : "text-[#8b313c]"} font-heroSectionFrist capitalize text-[33px] md:text-[56px] leading-10 md:leading-[72px]  font-semibold`}
          >
            Legacy Of Sweet Excellence
          </h2>
        </div>

        {/* Grid - 4 columns, 6 rows layout matching the image exactly */}
        <div
          className="
    grid grid-cols-4
    auto-rows-[minmax(50px,90px)]
    md:auto-rows-[minmax(95px,160px)]
    lg:auto-rows-[minmax(110px,200px)]
    gap-1 sm:gap-[5px] md:gap-1.5 lg:gap-[7px]
    mt-6 md:mt-8
    [&>div]:rounded-lg md:[&>div]:rounded-xl
    [&>div]:overflow-hidden
  "
        >
          {/* Block 1 */}
          <div className="relative col-span-1 row-span-2 bg-[#fce4ec] ">
            <img src={test} className="w-full h-full object-cover" alt="" />
          </div>

          {/* Block 2 */}
          <div className="flex items-center justify-center col-span-1  row-span-1 bg-[#7a2a34] dark:bg-lark-color p-2 sm:p-3 md:p-4 lg:p-5">
            <h5
              className={`${isDark ? "gradient-text" : "text-[#ffeff1]"} w-[50px] sm:w-20 md:w-[130px] text-xs sm:text-sm md:text-[22px] lg:text-[28px] leading-tight md:leading-7 font-semibold`}
            >
              Premium Quality
            </h5>
          </div>

          {/* Block 3 */}
          <div
            className={`${isDark ? "shadow-2xl shadow-[#ff87d1] dark:bg-linear-to-r dark:from-[#ff87d1] dark:to-[#ffe168]" : "bg-[#f5f0e8]"} flex
   flex-col justify-center items-start col-start-3 col-span-2 row-span-1 
        p-3 sm:p-4 md:p-4 lg:p-5 md:ps-6 lg:ps-8`}
          >
            <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#8b313c] dark:text-lark-font font-semibold">
              +25
            </span>
            <h5 className="text-xs sm:text-sm md:text-[22px] lg:text-[25px]  dark:text-lark-font text-[#8d5159]">
              Years Of La Crème
            </h5>
          </div>

          {/* Block 4 */}
          <div className="relative col-start-2 col-span-2 row-start-2 row-span-1 bg-[#f5f0e8]">
            <img src={test3} className="w-full h-full object-cover" alt="" />
          </div>

          {/* Block 5 */}
          <div className="flex flex-col items-start justify-center col-start-1 col-span-2 row-start-3 row-span-1 bg-[#7a2a34] dark:bg-lark-color p-3 sm:p-4 md:p-4 lg:p-5 md:ps-6 lg:ps-8">
            <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#ffeff1] dark:text-dark-font font-semibold">
              100%
            </span>
            <h5
              className={`${isDark ? "gradient-short-text" : "text-[#ffeff1]"} text-xs sm:text-sm md:text-[22px] lg:text-[25px]   font-semibold `}
            >
              Local Bakery
            </h5>
          </div>

          {/* Block 6 */}
          <div className="relative col-start-3 col-span-1 row-start-3 row-span-1 bg-[#fce4ec]">
            <img src={test4} className="w-full h-full object-cover" alt="" />
          </div>

          {/* Block 7 */}
          <div className="flex flex-col justify-center items-center md:items-start col-start-4 col-span-1 row-start-2 row-span-2 bg-[#7a2a34] dark:bg-lark-color p-3 sm:p-4 md:p-4 lg:p-5">
            <span className="text-lg md:text-3xl lg:text-4xl text-[#ffeff1]  dark:text-dark-font font-semibold">
              +5,000
            </span>
            <h5
              className={`${isDark ? "gradient-short-text" : "text-[#ffeff1]"} text-xs sm:text-sm md:text-[22px] lg:text-[25px] font-semibold`}
            >
              Happy Customers
            </h5>
          </div>
        </div>
      </section>
    </div>
  );
}
