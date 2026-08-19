import { Link } from "react-router-dom";
import test from "../../assets/test.webp";
import { useCategoriesStore, useDarkMode } from "../../Store/store";
export default function CollectionSectionUi() {
  const { value: isDark } = useDarkMode();
  const { handleCategory, category , setSelectedCategories } = useCategoriesStore();

  const chooseCategory = (documentId) => {
    setSelectedCategories([documentId]);
  };

  return (
    <div className="flex justify-center w-full items-center dark:bg-dark-color bg-whitee">
      <section className="container pt-10 mb-auto flex-col flex gap-3 w-full p-4 ">
        <div className="flex-col gap-3 p-5 justify-center flex items-center">
          <svg
            width="27"
            height="20"
            viewBox="0 0 27 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.7852 11.9507C22.1911 12.0461 23.6929 11.4894 24.9231 10.3599C27.2716 7.83058 27.1757 4.09226 24.8272 1.75383C22.4787 -0.584609 18.6284 -0.584609 16.2799 1.75383C14.6823 3.44005 14.3148 6.33525 14.7781 8.21237C15.4331 10.8371 17.0467 14.7027 22.2071 18.457C23.597 19.475 25.2746 20 27 20C21.0728 16.8185 19.4752 11.7598 20.7852 11.9507Z"
              fill={`${isDark ? "#fff8f0 " : "#812e3a"}`}
            ></path>
            <path
              d="M2.1568 1.75383C-0.191716 4.09226 -0.287575 7.83058 2.06095 10.3599C3.27515 11.4894 4.7929 12.0461 6.19881 11.9507C7.50887 11.7598 5.91124 16.8185 0 20C1.72544 20 3.40296 19.4591 4.7929 18.457C9.95325 14.7027 11.5509 10.8531 12.2219 8.21237C12.6852 6.33525 12.3178 3.44005 10.7201 1.75383C8.35562 -0.584609 4.50533 -0.584609 2.1568 1.75383Z"
              fill={`${isDark ? "#fff8f0 " : "#812e3a"}`}
            ></path>
          </svg>
          <p
            className="text-[#ae5863] text-[10px] font-bold
 dark:text-lark-font
   md:text-[13px]
    lg:text-[15px]
     xl:text-[20px]"
          >
            {`Indulge in a World of Flavors`}
          </p>
          <h2
            className={`
              ${isDark ? "gradient-short-text" : "text-[#752a33]"}
              font-heroSectionFrist
              capitalize
               text-[28px] md:text-3xl lg:text-4xl xl:text-5xl
              leading-10 sm:leading-10 md:leading-[72px]
              font-semibold
            `}
          >
            La Crème Collection
          </h2>
        </div>
        <div className="gap-6 lg:gap-8 xl:gap-x-8 xl:gap-y-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mx-auto mt-8 md:mt-10 w-fit">
          {category.map((el) => {
            return (
              <Link
                to="/menu"
                key={el.id}
                onClick={() => chooseCategory(el.documentId)}
              >
                <div className="group relative mx-auto rounded-full w-[130px] md:w-[150px] lg:w-[170px] xl:w-[200px] aspect-square overflow-clip">
                  <img
                    className="object-cover absolute text-transparent inset-0 h-full w-full
               group-hover:scale-110 transition-transform duration-300"
                    src={`http://localhost:1338${el.categoryImg?.url}`}
                    alt="Bakery & Savoury"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex justify-center items-center gap-1">
                  <span className="block font-semibold text-[#752a33] dark:text-dark-font text-sm md:text-base text-center">
                    {el.categoryName}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
