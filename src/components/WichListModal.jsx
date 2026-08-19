import { GiChewedHeart } from "react-icons/gi";
import { ApiUrl, useDarkMode, useWichListModal } from "../Store/store";
import { motion } from "motion/react";
import { ImHeartBroken } from "react-icons/im";
import { useNavigate } from "react-router-dom";
import { RiCloseCircleFill } from "react-icons/ri";
import { normalizeImageUrl } from "../helpers/normalizeImageUrl";
import toast from "react-hot-toast";

export default function WichListModal() {
  const { closeModal, products, removeFromWichList } = useWichListModal();
  const { value: isDark } = useDarkMode();
  const navigate = useNavigate();
  const handelClose = (event) => {
    event.stopPropagation();
    closeModal();
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={handelClose}
      className="bg-black/60 fixed inset-0 flex justify-center items-center z-40"
    >
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.98, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full m-3 lg:m-0 lg:max-w-[720px] lg:min-w-[300px] min-h-auto max-h-[80vh] bg-whitee dark:bg-dark-color rounded-3xl flex flex-col overflow-hidden"
      >
        <button
          aria-label="Close wishlist"
          onClick={closeModal}
          className="absolute top-4 right-4 text-2xl p-1 rounded-md "
        >
          <RiCloseCircleFill className="text-2xl dark:text-[#ff87d1] text-lightt md:text-[35px]" />
        </button>

        <h3
          className={` ${isDark ? `dark:bg-linear-to-r dark:from-[#ff87d1] from-45% to-60% dark:to-[#ffe168]  dark:bg-clip-text  dark:text-transparent` : `text-lightt`} text-2xl tracking-wide my-7 md:my-8 lg:my-9.5 xl:my-11 md:text-3xl xl:text-5xl
         font-heroSectionFrist font-semibold capitalize flex justify-center items-center`}
        >
          my Wish List{" "}
          <GiChewedHeart className="dark:text-[#ffe168] text-3xl lg:text-5xl text-lightt  md:text-[45px] mx-3" />
        </h3>

        <div className=" mx-2 my-auto md:mx-6 md:my-6 overflow-y-auto flex-1 dark:text-[#ff87d1] text-text p-2 md:p-4 min-h-0">
          <div className="flex flex-col divide-y divide-[#8b313c23] rounded-2xl ">
            {products.length === 0 && (
              <motion.p className="dark:bg-linear-to-r dark:from-[#ff87d1] from-45% to-60% dark:to-[#ffe168]  dark:bg-clip-text  dark:text-transparent text-lightt text-center font-bold text-2xl xl:text-3xl">
                No Products Added Yet !!
              </motion.p>
            )}

            {products.map((el) => {
              {
                /*--------------fix IMG URL--------------*/
              }

              const rawUrl = el.img?.[0]?.url;
              const imgUrl = normalizeImageUrl(rawUrl);

              {
                /*--------------fix IMG URL--------------*/
              }
              return (
                <div
                  key={el.documentId}
                  className="flex items-center dark:bg-lark-color m-1 dark:shadow-black shadow-gray-400  p-3 rounded-2xl shadow-xl gap-4 py-4"
                >
                  <button
                    onClick={() => {
                      navigate(`/product/${el.documentId}`);
                      closeModal();
                    }}
                    className="shrink-0 w-[45px] md:w-20 cursor-pointer h-[45px] md:h-20 rounded-lg overflow-hidden bg-gray-100"
                  >
                    <img
                      className="w-full h-full object-cover"
                      src={imgUrl}
                      alt="Product image"
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <h2 className=" text-[15px] md:text-[17px] xl:text-[23px] dark:bg-linear-to-r dark:from-[#ff87d1] dark:to-[#ffe168]  dark:bg-clip-text  dark:text-transparent text-text font-semibold truncate">
                      {el.name}
                    </h2>
                    <p className="text-[10px] md:text-[12px] xl:text-[15px] text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
                      {el.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <p className="text-[12px] text-text dark:text-lark-font md:text-[16px] xl:text-xl font-semibold">
                      {el.price} EGP
                    </p>
                    <button
                      onClick={() => {
                        removeFromWichList(el.documentId);
                        if (isDark) {
                          toast("Removed Successfully !", {
                            style: {
                              borderRadius: "10px",
                              // background: '#22203A',
                              background:
                                "linear-gradient(90deg, #ff66c4 0%, #ff93d5 45%,#ffe375 100%)",
                              color: "#fff",
                              fontWeight: "700",
                              fontSize: "14px",
                              letterSpacing: "0.5px",
                            },
                          });
                        } else {
                          toast("Removed Successfully!", {
                            style: {
                              borderRadius: "10px",
                              background: "#fff8f0",
                              color: "#a93b4b",
                              fontWeight: "700",
                              fontSize: "14px",
                              letterSpacing: "0.5px",
                            },
                          });
                        }
                      }}
                      className="p-1"
                    >
                      <ImHeartBroken className="dark:text-[#ff87d1] dark:hover:text-[#ff87d1af] ease-in transition hover:text-[#8b313c91] text-lightt text-[15px] md:text-xl xl:text-2xl" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
