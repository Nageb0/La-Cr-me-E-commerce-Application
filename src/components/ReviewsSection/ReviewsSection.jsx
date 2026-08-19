import Marquee from "react-fast-marquee";
import { useDarkMode } from "../../Store/store";
import MassegCard from "./MassegCard";

export default function ReviewsSection() {
  const { value: isDark } = useDarkMode();

  return (
    <section className="w-full flex justify-center bg-whitee dark:bg-dark-color py-14 sm:py-16 md:py-24">
      <div className="w-full px-4 container mx-auto flex flex-col items-center gap-10 sm:gap-14 md:gap-20 text-center">

        {/* Heading */}
        <div className="flex flex-col items-center gap-2.5">
          <p className="text-[12px] md:text-[14px] xl:text-[18px] tracking-[0.2em] uppercase dark:text-lark-font text-[#8d5159]">
            There are words here that express us
          </p>

          <h2
            className={`
              ${isDark ? "gradient-text" : "text-text"}
              font-heroSectionFrist
              capitalize
              text-[33px] md:text-[48px] xl:text-[65px]
              leading-10 sm:leading-10 md:leading-[72px]
              font-semibold
            `}
          >
            Our Lovers
          </h2>
        </div>

        {/* Marquee */}
        <Marquee
          className="w-full py-6 sm:py-8 md:py-12 xl:py-14"
          gradient={false}
          speed={25}
          pauseOnHover
          autoFill
        >
          <div className="mx-3 sm:mx-4 md:mx-5">
            <MassegCard />
          </div>
          <div className="mx-3 sm:mx-4 md:mx-5">
            <MassegCard />
          </div>
          <div className="mx-3 sm:mx-4 md:mx-5">
            <MassegCard />
          </div>
        </Marquee>
      </div>
    </section>
  );
}
