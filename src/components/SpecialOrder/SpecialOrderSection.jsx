import Swip from "./Swip"
import { useDarkMode } from "../../Store/store"
import ButtonOrder from "../ButtonOrder"

export default function SpecialOrderSection() {
  const { value: isDark } = useDarkMode()
  return (
       <section className=" w-full min-h-[800px] bg-whitee dark:bg-dark-color relative flex
        justify-center items-center">


        <div className="  flex flex-col-reverse gap-3 p-3 md:flex-row container w-full  ">


           <div className="p-3 flex w-full md:w-1/2 flex-col md:justify-center gap-2">

<h1 className={`${isDark ? 'gradient-text' : 'text-[#812e3a]'} font-heroSection pb-4 text-[25px]
 md:text-[38px]
 lg:text-[40px]
 xl:text-[45px]
  leading-none`}
  >Order A Very Special Cake</h1>


<h5 className="font-heroSectionFrist
 text-[#8d4851] font-light
  dark:text-lark-font
   text-[18px]
   md:text-[20px]
    lg:text-2xl
     xl:text-3xl"
     >Make Your Celebration Unforgettable</h5>


<p className="text-[#ae5863] text-[10px] w-full
 dark:text-lark-font
   md:text-[13px]
    lg:text-[15px] lg:max-w-[520px]
     xl:text-[20px]"
       >
  {`Looking for something beyond the ordinary? Our custom cakes are designed to turn any occasion into a memorable event. 
Whether you're planning a surprise party, celebrating a birthday, engagement, or wedding,
 we'll create a stunning, personalized cake that reflects your unique style.
From character-themed designs like Spider-Man to personalized messages, our cakes are crafted to be as special as your celebration.`}
</p>
<ButtonOrder />
           </div>
          <div className=" bg-lightt dark:bg-linear-to-r
dark:from-[rgba(255,102,196,1)]
dark:via-[rgba(255,147,213,1)]
dark:to-[rgba(255,227,117,1)] transition-shadow duration-300
 dark:hover:shadow-[0_40px_100px_rgba(255,102,196,0.45),0_20px_60px_rgba(255,227,117,0.35)]   rounded-4xl ">
           <Swip />
           </div>
        </div>
    </section>
  )
}
