import ButtonOrder from "../ButtonOrder";
import cakeImg from "../../assets/HeroSectionImg/edCakeImgpng.webp"
import mobileImg from "../../assets/HeroSectionImg/mobileImgHeroSection.png"
import { useDarkMode } from "../../Store/store";

export default function HeroSection() {
  const { value: isDark } = useDarkMode()
  return (
    <div className={`${isDark ? 'dark:bg-dark-color' : 'bg-linear-to-br/shorter from-lightt from-30% via-[#ae5863] to-[#a35a63]'} w-full flex h-[84vh]   justify-center items-center`}>
      <div className="container w-full flex flex-col-reverse md:flex-row justify-center md:justify-between items-center">

        {/* Text Section */}
        <div className="flex flex-col gap-1 md:gap-1 items-center md:items-start text-center md:text-left">

          {/* Titles */}
          <div className="flex gap-3 p-6 flex-col items-center md:items-start">
            
            <h2 className="font-heroSectionFrist text-whitee dark:text-lark-font text-[28px] md:text-xl lg:text-3xl xl:text-5xl">
              Savor the Delight
            </h2>

            

            <h1 className={`${isDark ? 'gradient-text' : 'text-whitee'} font-heroSection text-[40px] md:text-[42px] lg:text-[50px] xl:text-[95px] leading-none`}>
              of Our Cake
            </h1>
            {/* Mobile-only image */}
            <div className="w-[55%] max-w-[200px] sm:max-w-[260px] mx-auto md:hidden">
              <img src={mobileImg} className="h-full w-full" alt="Mobile Img" />
            </div>

            <p className="text-whitee dark:text-lark-font text-[12px] md:text-[13px] lg:text-[15px] xl:text-[20px] max-w-[520px] mx-auto md:mx-0">
            {`Cakes come in a delightful variety of forms! From the
            timeless round layer cakes to rich chocolate cakes,
            fluffy sponge cakes, and even decadent cheesecakes,
            the options are endless.`}
          </p>
          </div>

          {/* Paragraph */}
          

          {/* Button - centered on mobile, left on md+ */}
          <div className="w-full flex justify-center md:justify-start mt-4 md:mt-0 ">
            <ButtonOrder />
          </div>
        </div>

        {/* Image Section-desktop */}
  <div className="md:max-w-[430px] p-4 lg:max-w-[570px] xl:max-w-[850px] hidden md:flex">
  <img
    src={cakeImg}
    alt="Cake Img"
    width="800"
    height="800"
    fetchPriority="high"
    loading="eager"
    className="w-full h-auto object-contain"  
  />
</div>

      </div>
    </div>
  )
}

