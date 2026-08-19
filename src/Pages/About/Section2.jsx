import React from "react";
import aboutTwo from "../../assets/aboutTwo.jpg";
import { useDarkMode } from "../../Store/store";

export default function Section2() {
  const { value: isDark } = useDarkMode();

  return (
    <section className="w-full py-16 lg:py-24 flex justify-center">
      <div className="container mx-auto px-4">
        <div className="relative flex flex-col lg:flex-row items-center">

   
          <div className="w-full lg:w-[75%] xl:w-[1200px] overflow-hidden rounded-2xl">
            <img
              src={aboutTwo}
              alt="Our Story"
              className="w-full  h-[300px] sm:h-[450px] md:h-[550px] lg:h-[700px] xl:h-[780px] object-cover"
            />
          </div>

         
          <div
            className="
              w-full
              lg:w-[650px]
              xl:w-[720px]
              bg-lightt/90
              dark:bg-lark-color/90
              rounded-2xl
              p-6
              sm:p-8
              lg:p-10
              mt-6
              lg:mt-0
              lg:absolute
              lg:right-0
              xl:-right-16
              lg:top-1/2
              lg:-translate-y-1/2
           
            "
          >
            <h2
              className={`${
                isDark ? "gradient-text" : "text-whitee"
              } font-heroSectionFrist font-bold text-4xl sm:text-5xl lg:text-[50px] xl:text-[65px] leading-tight`}
            >
              Our Story
            </h2>

            <h6
              className={`${
                isDark ? "gradient-short-text" : "text-whitee"
              } mt-3 text-xl sm:text-2xl lg:text-[20px] xl:text-[30px] font-semibold leading-snug`}
            >
              Over 25 Years From Passion to Perfection
            </h6>

            <div className="mt-6 flex flex-col gap-4 text-sm sm:text-base lg:text-[14px] xl:text-[17px] leading-8 text-whitee dark:text-dark-font">
              <p>
                Since 1999, Salé Sucré Patisserie has been sharing a little
                slice of France across the Middle East. With over 50 stores
                across Egypt, the UAE, and Kuwait, we've become known for our
                exquisite selection of freshly baked cakes, pastries, desserts,
                Middle Eastern sweets, and our iconic chocolates.
              </p>

              <p>
                We believe desserts should leave a lasting impression—it's the
                final note of a great meal. That's why we offer specialty
                gateaux, rich cheesecakes, elegant tarts, individual desserts,
                and classic French mini pastries, all crafted with the finest
                ingredients.
              </p>

              <p>
                At Salé Sucré, we pair beautiful presentation with irresistible
                flavor—all at an affordable price. Our commitment to excellence
                in service is just as important as the quality of our desserts
                and plays a key role in our success story.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}