import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { Link, useNavigate } from "react-router-dom";
import { useCategoriesStore, useDarkMode } from "../../Store/store";
// استيراد ملفات CSS الخاصة بـ Swiper
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import ProductCard from "../ProductCard";
import { MoveRight } from "lucide-react";

 const MoreSwiper = ({relatedProduct}) => {
  const { value: isDark } = useDarkMode();
   const { setSelectedCategories } = useCategoriesStore();
const navigate = useNavigate();
  const categoryId = relatedProduct?.[0]?.category?.documentId;
  const categoryName = relatedProduct?.[0]?.category?.categoryName;

  const handleShowMore = () => {
    if (categoryId) {
      setSelectedCategories([categoryId]);
    }
    navigate("/menu");
  };
  return (
    <>
      <section
        className={`${isDark ? "bg-dark-color" : "bg-whitee"} w-full p-0 lg:py-16  flex justify-center items-center `}
      >
        <div className="container px-4">
          
          <div className="flex flex-col  md:flex-row md:justify-between md:items-end mb-8 md:mb-10 md:gap-6">
            <div className="text-center md:text-start">
              <h2
                className={`
              ${isDark ? "gradient-short-text" : "text-lightt"}
              capitalize
              text-[17px] md:text-[18px] xl:text-[25px]
              font-bold pb-6 md:pb-0
            `}
              >
                More {categoryName}
              </h2>
            </div>

            <button onClick={handleShowMore}
              className="hidden dark:shadow-[0_0_35px_rgba(255,135,209,0.5)] group md:flex py-2.5 px-6 md:justify-center md:items-center
  bg-whitee hover:bg-lightt dark:text-dark-color dark:bg-linear-to-r
  dark:from-[#ff87d1] dark:to-[#ffe168] border-2 border-lightt
 text-lightt hover:text-whitee transition ease-in duration-100 delay-100 rounded-xl md:text-[15px] xl:text-[18px] font-bold "
            >
              <Link
                to="/menu"
                className="hidden md:gap-3 md:flex md:justify-center md:items-center"
              >
                Show More
                <MoveRight className="text-[25px] group-hover:translate-x-2 transition" />
              </Link>
            </button>
          </div>

          <div className="relative pb-8 md:pb-0 flex justify-center">
            <Swiper
              modules={[Navigation, ]}
              spaceBetween={10}
              navigation={{
                nextEl: ".custom-swiper-button-next",
                prevEl: ".custom-swiper-button-prev",
              }}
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
                  slidesPerView: 4,
                  spaceBetween: 8,
                },
              }}
            >
              {relatedProduct.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard el={product} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* arrows */}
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

          {/* mobile botton*/}
          <div className="flex md:hidden justify-center items-center">
            <button
              className="flex group dark:shadow-[0_0_35px_rgba(255,135,209,0.5)] md:hidden w-full p-2 max-w-[300px] justify-center items-center
  bg-whitee hover:bg-lightt dark:text-dark-color dark:bg-linear-to-r
  dark:from-[#ff87d1] dark:to-[#ffe168] border-2 border-lightt
 text-lightt hover:text-whitee transition ease-in duration-100 delay-100 rounded-xl font-bold "
            >
              <Link
                to="/menu"
                className="flex md:hidden gap-3 text-center text-[13px] "
              >
                Show More
                <MoveRight className="w-5 group-hover:translate-x-2 transition" />
              </Link>
            </button>
          </div>
          
        </div>
      </section>
    </>
  );
};

export default MoreSwiper;
