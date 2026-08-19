import { Link, useNavigate } from "react-router-dom";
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
import { useEffect } from "react";
import HeaderUserLogButton from "./HeaderUserLogButton";
import { useAuthStore } from "../Store/authStore";
import toast from "react-hot-toast";
import { ShoppingBasket } from "lucide-react";
import { HiOutlineMenuAlt2 } from "react-icons/hi";

export default function Header() {
  const { value: isDark, ToggleMode } = useDarkMode();
  const { isLoggedIn } = useAuthStore();
  const navigate = useNavigate();
  const { openModal, products } = useWichListModal();
  const { openCart, items } = useShopCart();
  const {openSideHeader} = useSideHeader();
 
  return (
    <header
      className={`${isDark ? "dark:bg-dark-color" : "bg-linear-to-br/shorter from-lightt from-80% via-100% to-100% via-[#ae5863] to-[#a35a63]"} w-full top-0 z-10 h-[16vh] p-4 flex justify-center items-center`}
    >
      <div className="container flex justify-between items-center gap-2 lg:gap-3 xl:gap-6">
        <button onClick={openSideHeader} className=" fa-solid fa-bars flex lg:hidden">
          <HiOutlineMenuAlt2 className="text-whitee font-semibold dark:text-lark-font
           p-0.5 dark:bg-transparent rounded-full text-[25px] sm:text-[35px]  cursor-pointer" />
        </button>
        {isDark === true ? (
          <Link to={"/"} className="shrink-0">
            <img
              rel="preloud"
              className="h-20 md:h-24 lg:h-16 xl:h-35"
              src={gradientLogo}
              alt="logo-img"
            />
          </Link>
        ) : (
          <Link to={"/"} className="shrink-0">
            <img
              rel="preloud"
              className="h-20 md:h-24 lg:h-16 xl:h-35"
              src={wtLg}
              alt="logo-img"
            />
          </Link>
        )}
        <div className="hidden lg:flex lg:max-w-[130px] xl:max-w-none lg:shrink">
          <SearchInput />
        </div>

        {/* className="dark:gradient-short-text transition delay-75 ease-in hover:text-[#B5B5B5]" */}
        <nav className=" decoration-0 hidden text-[12px] lg:text-[13px] font-semibold xl:text-[18px]  lg:flex lg:gap-4 xl:gap-13 shrink-0">
          <Link
            className={`${
              isDark ? "gradient-short-text" : "text-[#6a2934]"
            } transition delay-75 ease-in cursor-pointe hover:text-white`}
            to={"/"}
          >
            Home
          </Link>
          <Link
            className=" dark:hover:bg-linear-to-r cursor-pointe dark:hover:from-[#ffe375] dark:hover:to-[#ff6dc7] dark:hover:bg-clip-text  dark:hover:text-transparent dark:text-[#e4e3cf] text-white hover:text-[#6a2934] transition delay-75 ease-in"
            to={"/menu"}
          >
            Menu
          </Link>
          <Link
            className=" text-white hover:text-[#6a2934] cursor-pointe dark:hover:bg-linear-to-r dark:hover:from-[#ff87d1] dark:hover:to-[#ffe168] dark:hover:bg-clip-text dark:text-[#e4e3cf]  dark:hover:text-transparent transition delay-75 ease-in "
            to={"/about"}
          >
            About
          </Link>
          <Link
            className=" text-white hover:text-[#6a2934] 
            dark:hover:bg-linear-to-r cursor-pointer dark:hover:from-[#ffade0] dark:hover:to-[#ffe375] dark:hover:bg-clip-text dark:text-[#e4e3cf]  dark:hover:text-transparent transition delay-75 ease-in"
            to={"/contact"}
          >
            Contact Us
          </Link>
        </nav>
        <div className="gap-2 lg:gap-4 xl:gap-3 flex justify-center items-center shrink-0">
          {products.length > 0 && isLoggedIn ? (
            <button
              onClick={() => openModal()}
              className="relative cursor-pointer items-center justify-center"
            >
              <PiHeartFill
                className="text-lightt  bg-whitee p-0.5 font-bold
              dark:bg-linear-to-r dark:text-[#ffade0] dark:from-[#ffade0] 
             dark:to-[#ffe375] dark:bg-clip-text rounded-full text-[20px] md:text-[30px] lg:text-[24px] xl:text-[30px] cursor-pointer"
              />
              <span className="absolute top-0.5 md:top-1.5 md:right-1.5 xl:top-2 xl:right-1.5 right-0.5 font-semibold text-white dark:text-black text-xs xl:text-[16px] w-5 h-5 flex items-center justify-center rounded-full ">
                {products.length}
              </span>
            </button>
          ) : (
            <PiHeartThin
              onClick={() => {
                isLoggedIn
                  ? openModal()
                  : toast(
                      (t) => (
                        <div className="text-whitee dark:bg-lark-color rounded-xl dark:border-2 dark:border-gray-500 pl-6 p-3">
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
              className="text-lightt p-0.5 font-bold bg-white  dark:bg-lark-color dark:text-[#e4e3cf] rounded-full text-[20px] md:text-[30px] lg:text-[24px] xl:text-[30px] cursor-pointer"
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
          <div className="hidden lg:flex shrink-0">
            <HeaderUserLogButton />
          </div>
        </div>
        <button className="cursor-pointer hidden lg:flex shrink-0">
          <DarkMode isChecked={isDark} onChange={ToggleMode} />
        </button>
      </div>
    </header>
  );
}