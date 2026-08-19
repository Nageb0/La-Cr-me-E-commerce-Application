import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ProductCard from "../ProductCard";
import { Link } from "react-router-dom";
import { useDarkMode } from "../../Store/store";
// استيراد ملفات CSS الخاصة بـ Swiper
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import useProducts from "../../hooks/useProducts";

const SwiperBs = () => {
  const { value: isDark } = useDarkMode();
  const { products } = useProducts();
  return (
    <>
      <section
        className={`${isDark ? "bg-lark-color" : "bg-lightt"} py-16 box min-h-screen xl:min-h-[90vh] flex justify-center items-center `}
      >
        <div className="container px-4">
          {/* رأس السيكشن */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 md:mb-10 gap-6">
            <div className="text-center md:text-start">
              <h2
                className={`
              ${isDark ? "gradient-short-text" : "text-whitee"}
              font-heroSectionFrist
              capitalize
              text-[33px] md:text-[48px] xl:text-[65px]
              leading-10 sm:leading-10 md:leading-[72px]
              font-semibold
            `}
              >
                Best selling
              </h2>
              <div
                className={`${isDark ? "bg-gradient" : "bg-whitee"} h-1.5 w-30 md:w-25 xl:w-30 rounded-full mx-auto md:mx-0`}
              ></div>
            </div>

            <Link
              to="/menu"
              className="hidden md:block cursor-pointer bg-lightt dark:text-dark-color dark:bg-linear-to-r dark:from-[#ff87d1] dark:to-[#ffe168] px-6 py-4 border-2 border-whitee text-whitee rounded-2xl md:text-[15px] xl:text-xl font-semibold hover:translate-x-2 transition"
            >
              View All Products
            </Link>
          </div>

          {/* السويبر */}
          <div className="relative flex justify-center">
            <Swiper
              modules={[Navigation, Pagination]}
              slidesPerView={3}
              spaceBetween={10}
              navigation={{
                nextEl: ".custom-swiper-button-next",
                prevEl: ".custom-swiper-button-prev",
              }}
              pagination={{ clickable: true }}
              loop={true}
              className="my-custom-swiper w-full max-w-[1050px] overflow-visible"
              breakpoints={{
                320: {
                  slidesPerView: 2,
                  spaceBetween: 4,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 8,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 8,
                },
              }}
            >
              {products.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard el={product} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* الأسهم */}
            <div className="custom-swiper-button-next hidden lg:block absolute top-1/2 -translate-y-1/2 left-40 z-10">
              <div className="bg-white cursor-pointer dark:bg-dark-color rounded-full w-10 h-10 flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 dark:text-dark-color-icon text-lightt"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </div>
            </div>

            <div className="custom-swiper-button-prev hidden lg:block absolute top-1/2 -translate-y-1/2 right-40 z-10">
              <div className="bg-white cursor-pointer dark:bg-dark-color  rounded-full w-10 h-10 flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 dark:text-dark-color-icon text-lightt"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* زرار الموبايل */}
          <div className="mt-8 md:hidden">
            <Link
              to="/all-products"
              className="block w-full text-center border-2 border-whitee text-whitee py-4 rounded-2xl text-[15px] font-semibold hover:bg-whiteee hover:text-lightt transition"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default SwiperBs;
