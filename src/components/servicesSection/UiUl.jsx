import Img1 from "../../assets/ServiseSection/Img1.webp";
import Img2 from "../../assets/ServiseSection/Img2.webp";
import Img3 from "../../assets/ServiseSection/Img3.webp";
import Img4 from "../../assets/ServiseSection/Img4.webp";

export default function UiUl() {
  return (
   <ul className="grid grid-cols-2 lg:grid-cols-4
                         gap-6 md:gap-12 pt-8">
              <li  className="flex flex-col items-center gap-4">
                <img
                  src={Img1}
                  alt="Service icon"
                  className="w-[90px] h-[90px] md:w-[102px] md:h-[102px] object-contain"
                />

                <span className="font-semibold text-[#8b313c] dark:text-dark-font text-xs md:text-lg text-center">
                  Expert Craftsmanship
                </span>
              </li>
              <li  className="flex flex-col items-center gap-4">
                <img
                  src={Img2}
                  alt="Service icon"
                  className="w-[90px] h-[90px] md:w-[102px] md:h-[102px] object-contain"
                />

                <span className="font-semibold text-[#8b313c] dark:text-dark-font text-xs md:text-lg text-center">
                  Premium Ingredients
                </span>
              </li>
              <li  className="flex flex-col items-center gap-4">
                <img
                  src={Img3}
                  alt="Service icon"
                  className="w-[90px] h-[90px] md:w-[102px] md:h-[102px] object-contain"
                />

                <span className="font-semibold text-[#8b313c] dark:text-dark-font text-xs md:text-lg text-center">
                  Trusted for Over 25 Years
                </span>
              </li>
              <li  className="flex flex-col items-center gap-4">
                <img
                  src={Img4}
                  alt="Service icon"
                  className="w-[90px] h-[90px] md:w-[102px] md:h-[102px] object-contain"
                />

                <span className="font-semibold text-[#8b313c] dark:text-dark-font text-xs md:text-lg text-center">
                  Personalized Experience
                </span>
              </li>
            
          </ul>
  )
}
