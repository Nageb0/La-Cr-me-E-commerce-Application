import { Link } from "react-router-dom";
import gradientLogo from "../assets/LogoImg/Gr-Lg.png";
import wtLg from "../assets/LogoImg/Wt-Lg.png";
import { useDarkMode, useShopCart, useSideHeader, useWichListModal } from "../Store/store";
import SearchInput from "./SearchInput";
import DarkMode from "./DarkMode";
import {
  PiHeartFill,
  PiHeartThin,
  PiShoppingCartSimpleLight,
} from "react-icons/pi";
import { useEffect, useState } from "react";
// import { UserRound } from "lucide-react";
import HeaderUserLogButton from "./HeaderUserLogButton";
import { useAuthStore } from "../Store/authStore";
import { ShoppingBasket } from "lucide-react";
import { HiOutlineMenuAlt2 } from "react-icons/hi";

export default function Header() {
  const { value: isDark, ToggleMode } = useDarkMode();
  const { openModal, products } = useWichListModal();
  const [scrolled, setScrolled] = useState(false);
  const { isLoggedIn } = useAuthStore();
  const { openCart, items } = useShopCart();
  const { openSideHeader } = useSideHeader();
  const handleScroll = () => {
    const offset = window.scrollY;
    if (offset > 200) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("darkMode", isDark);
  }, [isDark]);

  const headerContainerClasses = `
    fixed top-4 left-1/2 -translate-x-1/2
     w-full p-2  lg:max-w-[80%] xl:max-w-[78%]
    z-50
    transition-all duration-300 ease-in-out
    ${scrolled ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10 pointer-events-none"}
  `;

  return (
    <div className={headerContainerClasses}>
      <div
        className="
            flex items-center justify-between lg:justify-center gap-6
            h-11 md:h-12 lg:h-14 xl:h-16 px-4
            bg-[#7a2a34]/80 dark:bg-linear-to-r
dark:from-[rgba(255,102,196,1)]/30
dark:via-[rgba(255,147,213,1)]/30
dark:to-[rgba(255,227,117,1)]/60
            border border-white/10
            rounded-full
            shadow-lg
            backdrop-blur-md
        "
      >
        {/* burger menu */}
         <button onClick={openSideHeader} className=" fa-solid fa-bars flex lg:hidden">
                  <HiOutlineMenuAlt2 className="text-whitee font-semibold dark:text-lark-font
                   p-0.5 dark:bg-transparent rounded-full text-[25px] sm:text-[35px]  cursor-pointer" />
                </button>
        {/* Logo */}
        <Link to={"/"}>
          <img
            rel="preload"
            className="h-9 xl:h-14"
            src={isDark ? gradientLogo : wtLg}
            alt="logo-img"
          />
        </Link>

        {/* Search */}
        <div className="lg:flex hidden">
          <SearchInput />
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-6 text-[12px] font-semibold xl:text-[16px] text-gray-300">
          <Link className="hover:text-white transition-colors" to={"/"}>
            Home
          </Link>
          <Link className="hover:text-white transition-colors" to={"/menu"}>
            Menu
          </Link>
          <Link className="hover:text-white transition-colors" to={"/about"}>
            About
          </Link>
          <Link className="hover:text-white transition-colors" to={"/contact"}>
            Contact Us
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {products.length > 0 ? (
            <button
              onClick={() => openModal()}
              className="relative cursor-pointer items-center justify-center"
            >
              <PiHeartFill
                className="text-lightt p-0.5 font-bold bg-white
              dark:bg-linear-to-r dark:text-[#ffade0] dark:from-[#ffade0] 
             dark:to-[#ffe375] dark:bg-clip-text rounded-full text-[23px] md:text-3xl cursor-pointer"
              />
              <span className="absolute top-0.5 right-0.5 md:top-1 md:right-1.5 font-semibold text-white dark:text-black text-[9px] md:text-xs w-5 h-5 flex items-center justify-center rounded-full ">
                {products.length}
              </span>
            </button>
          ) : (
            <PiHeartThin
              onClick={() => openModal()}
              className="text-lightt p-1 font-bold bg-white dark:bg-lark-color dark:text-[#e4e3cf] rounded-full text-2xl md:text-3xl cursor-pointer"
            />
          )}
          <button
            onClick={() => {
              isLoggedIn
                ? openCart()
                : toast(
                    (t) => (
                      <div className="bg-whitee dark:bg-lark-color rounded-xl dark:border-2 dark:border-gray-500 pl-6 p-3">
                        <span className="uppercase dark:text-dark-font ">
                          You must{" "}
                          <b className="text-lightt dark:text-lark-font">
                            Login
                          </b>{" "}
                          or
                          <b className="text-lightt dark:text-lark-font">
                            {" "}
                            Create an account
                          </b>{" "}
                          first
                          <span className="text-[#712934] dark:text-lark-font">
                            {" "}
                            {"-->"}{" "}
                          </span>
                          <button
                            className="mx-1.5 bg-lightt text-whitee dark:bg-lark-color dark:border-2 dark:border-gray-500 px-3 py-1.5 rounded-xl"
                            onClick={() => navigate("/login")}
                          >
                            Login
                          </button>
                        </span>
                      </div>
                    ),
                    {
                      style: {
                        background: "transparent",
                        boxShadow: "none",
                        padding: "0",
                      },
                    },
                  );
            }}
            className="relative cursor-pointer "
          >
            <ShoppingBasket className="text-whitee w-6 h-6 sm:w-8 sm:h-8 lg:w-6 lg:h-6 xl:w-9 xl:h-9 font-semibold dark:text-lark-font p-0.5 dark:bg-transparent rounded-full cursor-pointer" />
            <span
              className="absolute -top-1 left-3.5 md:-top-0.5 md:left-5 xl:-top-1 xl:left-5.5 font-semibold bg-red-70 dark:bg-[#ffade0] dark:text-black rounded-full
                text-white text-xs w-3 h-3 md:w-3.5 md:h-3.5 xl:w-4.5 xl:h-4.5 flex items-center justify-center "
            >
              {items.length}
            </span>
          </button>
          <div className=" hidden lg:flex">
            <DarkMode isChecked={isDark} onChange={ToggleMode} />
          </div>
          
        </div>
      </div>
    </div>
    // ملاحظة: قمنا بإزالة الـ Header الأصلي بالكامل لأنه سيتم استبداله بهذا الشريط عند الـ scroll
    // إذا كنت تريد أن يكون هناك Header أساسي في الأعلى ويختفي ليظهر هذا، ستحتاج إلى تعديل إضافي.
  );
}
