import whiteLog from "../assets/LogoImg/Wt-Lg.png"
import gradLogo from "../assets/LogoImg/Gr-Lg.png"
import { TiSocialTwitter } from "react-icons/ti";
import { TiSocialFacebook } from "react-icons/ti";
import { RiInstagramFill } from "react-icons/ri";
import { IoLogoTiktok } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useDarkMode } from "../Store/store";
export default function Footer() {
  const {value : isDark} = useDarkMode()
  const LinkClassName = "text-gray-300 hover:text-gray-100 dark:text-[#f7f4db] hover:translate-x-2 transition-all duration-200 ease-in dark:hover:bg-linear-to-r dark:hover:from-[#ffe375] dark:hover:to-[#ff6dc7] dark:hover:bg-clip-text  dark:hover:text-transparent dark:text-[#e4e3cf] transition delay-75 "
  return (
    <footer className={`${isDark ? 'dark:bg-dark-color' : 'bg-linear-to-br/shorter from-[#a93b4b] from-30% via-[#ae5863] to-[#a35a63] min-h-[250px]'} w-full min-h-[250px]  flex justify-center items-center`}>
       <div className='container p-25 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid gap-15 md:gap-30 lg:gap-48'>
        <div className="text-white flex flex-col w-full h-full justify-between">
          <div className="gap-4 flex-col flex justify-around ">
              {isDark === true ? (<Link to={"/"}><img rel="preloud" className="h-35" src={gradLogo} alt="logo-img"/></Link>) 
              : (<Link to={"/"}><img rel="preloud" className="h-35" src={whiteLog} alt="logo-img" /></Link>)}
           <p className="text-lark-font  text-[13px]">We are a residential interior design firm located in Portland. Our boutique-studio offers more than</p>
          </div>
           <div className="flex gap-3 text-white">
<TiSocialTwitter className=" text-white w-5 h-5"/>
<TiSocialFacebook className=" text-white w-6 h-6"/>
<IoLogoTiktok className=" text-white w-5 h-5"/>
<RiInstagramFill className=" text-white w-5 h-5"/>
           </div>
        </div>
        {/* dark:bg-linear-to-r dark:from-[#ffe375] dark:to-[#ff6dc7] dark:bg-clip-text  dark:text-transparent dark:text-[#e4e3cf]  */}
        <div className="flex flex-col gap-3 ">
          <p className="text-white dark:bg-linear-to-r dark:from-[#ffe375] dark:to-[#ff6dc7] dark:bg-clip-text  dark:text-transparent font-bold">Services</p>
          <Link to={"/bonusprogram"} className={LinkClassName}>Bonus program</Link>
          <Link to={"/giftcards"} className={LinkClassName}>Gift cards</Link>
          <Link to={"/credit"} className={LinkClassName}>Credit and payment</Link>
          <Link to={"/service"} className={LinkClassName}>Service contracts</Link>
          <Link to={"/non"} className={LinkClassName}>Non-cash account</Link>
          <Link to={"/payment"} className={LinkClassName}>Payment</Link>
        </div>
        <div className="flex flex-col gap-3 ">
          <p className="text-white font-bold dark:bg-linear-to-r dark:from-[#ffe375] dark:to-[#ff6dc7] dark:bg-clip-text  dark:text-transparent">Assistance to the buyer</p>
          <Link to={"/bonusprogram"} className={LinkClassName}>Find an order</Link>
          <Link to={"/giftcards"} className={LinkClassName}>Terms of delivery</Link>
          <Link to={"/credit"} className={LinkClassName}>Exchange and return of goods</Link>
          <Link to={"/service"} className={LinkClassName}>Guarantee</Link>
          <Link to={"/non"} className={LinkClassName}>Frequently asked questions</Link>
          <Link to={"/payment"} className={LinkClassName}>Terms of use of the site</Link>
        </div>
       </div>
    </footer>
  )
}
