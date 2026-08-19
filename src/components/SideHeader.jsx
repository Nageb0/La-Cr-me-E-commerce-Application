import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCategoriesStore, useDarkMode, useSideHeader } from "../Store/store";
import {
  MdArrowDropDown,
  MdOutlineArrowRight,
  MdOutlineRestaurantMenu,
} from "react-icons/md";
import { Link } from "react-router-dom";
import HeaderUserLogButton from "./HeaderUserLogButton";
import DarkMode from "./DarkMode";
import SearchInput from "./SearchInput";
import { useNavigate } from "react-router-dom";
export default function SideHeader() {
  const { value, closeSideHeader } = useSideHeader();
  const { value: isDark, ToggleMode } = useDarkMode();
  const {
    category,
    selectedCategories,
    setSelectedCategories,
    handleCategory,
    toggleCategory,
    openCategory,
  } = useCategoriesStore();

  const navigate = useNavigate();

  const chooseCategory = (documentId) => {
   setSelectedCategories([documentId])
    closeSideHeader();
    navigate("/menu");
  };
  return (
    <AnimatePresence>
      {value && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 lg:hidden flex bg-black/50 z-9999"
            onClick={closeSideHeader}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          {/* Side Menu */}
          <motion.aside
            className="fixed top-0 left-0 lg:hidden h-screen w-full md:w-[500px] bg-whitee dark:bg-lark-color z-9999 shadow-xl flex flex-col"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 30,
            }}
          >
            <button onClick={closeSideHeader} className="p-4 text-2xl shrink-0">
              <MdOutlineRestaurantMenu className="text-lightt dark:text-lark-font"/>
            </button>

            <div className="flex flex-col justify-center items-center gap-3 p-3 flex-1 min-h-0">
              <div className="bg-lightt rounded-2xl dark:bg-dark-color flex flex-col gap-3 w-full p-3 min-h-20 shrink-0">
                <div className="flex p-3 gap-3 justify-between items-center">
                  <div className="lg:hidden flex">
                    <HeaderUserLogButton />
                  </div>
                  <button className="cursor-pointer flex lg:hidden">
                    <DarkMode isChecked={isDark} onChange={ToggleMode} />
                  </button>
                </div>

                <div className=" flex lg:hidden">
                  <SearchInput />
                </div>
              </div>

              <div className="bg-lightt dark:bg-dark-color rounded-2xl flex flex-col gap-3 p-3 overflow-y-auto flex-1 min-h-0 w-full">
                {category?.map((el) => (
                  <div key={el.id} className="w-full">
                    {/* Main category */}

                    <div className="flex items-center justify-between border-b border-white/20 py-5">
                      <button
                        onClick={() => chooseCategory(el.documentId)}
                        className="text-[14px] sm:text-[18px] md:text-[20px] transition-transform duration-300 hover:translate-x-3 cursor-pointer font-semibold text-left dark:text-lark-font text-whitee"
                      >
                        {el.categoryName}
                      </button>

                      {el.subcategories?.length > 0 && (
                        <button onClick={() => toggleCategory(el.id)}>
                          {openCategory === el.id ? (
                            <MdArrowDropDown size={24} />
                          ) : (
                            <MdOutlineArrowRight size={24} />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Subcategories */}
                    {openCategory === el.id &&
                      el.subcategories?.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => chooseCategory(sub.documentId)}
                          className=" text-[14px] sm:text-[18px] md:text-[20px] block w-full text-left cursor-pointer transition-transform duration-300 hover:translate-x-3 py-3 pl-6 border-b border-white/10 dark:text-lark-font text-whitee"
                        >
                          {sub.subcategoryName}
                        </button>
                      ))}
                  </div>
                ))}

                 <nav className=" decoration-0  flex-row justify-center items-center lg:hidden  text-[12px] sm:text-[16px] md:text-[17px] font-semibold xl:text-[18px] flex gap-5 ">
          <Link
          onClick={closeSideHeader}
            className={`${
              isDark ? "gradient-short-text" : "text-[#6a2934]"
            } transition delay-75 ease-in cursor-pointe hover:text-white`}
            to={"/"}
          >
            Home
          </Link>
          <Link
          onClick={closeSideHeader}
            className=" dark:hover:bg-linear-to-r cursor-pointe dark:hover:from-[#ffe375] dark:hover:to-[#ff6dc7] dark:hover:bg-clip-text  dark:hover:text-transparent dark:text-[#e4e3cf] text-white hover:text-[#6a2934] transition delay-75 ease-in"
            to={"/menu"}
          >
            Menu
          </Link>
          <Link
          onClick={closeSideHeader}
            className=" text-white hover:text-[#6a2934] cursor-pointe dark:hover:bg-linear-to-r dark:hover:from-[#ff87d1] dark:hover:to-[#ffe168] dark:hover:bg-clip-text dark:text-[#e4e3cf]  dark:hover:text-transparent transition delay-75 ease-in "
            to={"/about"}
          >
            About
          </Link>
          <Link
          onClick={closeSideHeader}
            className=" text-white hover:text-[#6a2934] 
            dark:hover:bg-linear-to-r cursor-pointer dark:hover:from-[#ffade0] dark:hover:to-[#ffe375] dark:hover:bg-clip-text dark:text-[#e4e3cf]  dark:hover:text-transparent transition delay-75 ease-in"
            to={"/contact"}
          >
            Contact Us
          </Link>
        </nav>

              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}