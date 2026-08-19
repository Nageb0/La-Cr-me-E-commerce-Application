import { Link } from "react-router-dom";
import { PiArrowRightThin, PiHeartFill, PiHeartThin } from "react-icons/pi";
import { normalizeImageUrl } from "../helpers/normalizeImageUrl";
import { useDarkMode, useWichListModal } from "../Store/store";
import toast from "react-hot-toast";

export default function ProductCard({ el }) {
  const { removeFromWichList, products, addToWichList } = useWichListModal();
  const rawUrl = el.img?.[0]?.url;
  const imgUrl = normalizeImageUrl(rawUrl);
  const { value: isDark } = useDarkMode();

  return (
    <div className="group relative flex flex-col bg-white dark:bg-dark-color rounded-2xl p-0.5 md:p-2 xl:p-3 shadow-sm border border-text/8 dark:border-0 h-60 md:h-[300px] xl:h-[380px] w-[135px] md:w-[190px] xl:w-[220px] ">
      <div className="relative aspect-square overflow-hidden rounded-2xl mb-4">
        <Link to={`/product/${el.documentId}`}>
          <img
            src={imgUrl}
            alt="hgjhg"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>

        {/* أيقونة المفضلة */}
        <div className="absolute top-1 left-1 md:top-1.5 xl:top-4 xl:left-4 md:left-1.5">
          {products.some((p) => p.documentId === el.documentId) ? (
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
              type="button"
              className="flex h-7 w-7 xl:h-10 xl:w-10 md:h-8 md:w-8 items-center justify-center rounded-full bg-white/70 dark:bg-dark-color/70 backdrop-blur-sm transition-colors"
            >
              <PiHeartFill className="text-lightt p-1 font-bold dark:hover:text-dark-color-icon transition-colors ease-in duration-75 dark:hover:shadow-2xs dark:hover:shadow-dark-color-icon dark:text-dark-color-icon rounded-full text-2xl md:text-3xl cursor-pointer" />
            </button>
          ) : (
            <button
              onClick={() => {
                addToWichList(el);
                if (isDark) {
                  toast("Added Successfully !", {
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
                  toast("Added Successfully !", {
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
              type="button"
              className="flex h-7 w-7 xl:h-10 xl:w-10 md:h-8 md:w-8 items-center justify-center rounded-full bg-white/70 dark:bg-dark-color/70 backdrop-blur-sm transition-colors"
            >
              <PiHeartThin className="text-lightt p-1 font-bold dark:hover:text-dark-color-icon transition-colors ease-in duration-75 dark:hover:shadow-2xs dark:hover:shadow-dark-color-icon dark:text-[#e4e3cf] rounded-full text-2xl md:text-3xl cursor-pointer" />
            </button>
          )}
        </div>

        {/* {products.some((p) => p.documentId === el.documentId) ? (
            <PiHeartFill
              onClick={() => removeFromWishList(el.id)}
              className="text-red-700 text-3xl cursor-pointer"
            />
          ) : (
            <PiHeartThin
              onClick={() => addToWishList(el)}
              className="text-black text-3xl cursor-pointer 
             transition-all duration-300 
             hover:text-red-700 hover:scale-110 hover:drop-shadow-[0_0_12px_red]"
            />
          )} */}

        {/* حالة التوفر (Available / Out of Stock) */}

        <div className="absolute top-1 right-1 xl:top-4 xl:right-4 md:top-2 md:right-2">
          {el.isAvailable ? (
            <div className="flex items-center gap-0.5 md:gap-1 xl:gap-1.5 rounded-lg bg-[#E6FDE0] px-2 md:px-2.5 xl:px-3 py-1.5 text-[#1a491d]">
              <span className="h-1.5 w-1.5 xl:w-3 xl:h-3 hidden md:block rounded-full bg-[#2e7d32]"></span>
              <span className="text-[7px] md:text-[9px] xl:text-[14px] font-semibold md:font-bold uppercase">
                Available
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-0.5 md:gap-1 xl:gap-1.5 rounded-lg bg-[#d32f2f] px-2 md:px-2.5 xl:px-3 py-1.5 text-white">
              <span className="h-1.5 w-1.5 xl:w-3 xl:h-3 hidden md:block rounded-full bg-white"></span>
              <span className="text-[7px] md:text-[8px] xl:text-[14px] font-semibold md:font-bold uppercase">
                Out Of Stock
              </span>
            </div>
          )}
        </div>
      </div>

      {/* الجزء الأوسط: النصوص */}
      <div className="flex flex-col px-2 mb-3">
        <h5 className="text-[13px] md:text-[17px] xl:text-lg font-semibold line-clamp-2 dark:text-lark-font text-[#333] mb-1">
          <Link to="#">{el.name}</Link>
        </h5>
        <p className="text-[10px] xl:text-sm text-gray-400 line-clamp-1 dark:text-lark-font/80 font-medium">
          {el.size} {el.flavor ? `- ${el.flavor}` : ""}
        </p>
      </div>

      {/* الجزء السفلي: السعر وزر الإضافة */}
      <div className="flex items-center justify-between px-2 mt-auto relative">
        <div className="flex items-baseline gap-1">
          <span className="text-[13px] md:text-[15px] xl:text-lg font-semibold dark:text-lark-font text-text">
            EGP
          </span>
          <span className="text-[14px] md:text-[18px] xl:text-2xl font-bold dark:text-lark-font text-text">
            {el.price}
          </span>
        </div>

        {/* زر السهم البني المميز في الزاوية */}
        <div className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2">
          <button className="flex h-8 w-8 md:h-10 md:w-10 xl:h-14 xl:w-14 items-center justify-center rounded-full dark:bg-lark-color dark:text-dark-color-icon  bg-text text-white shadow-lg transition-transform hover:scale-105 active:scale-95">
            <Link to={`/product/${el.documentId}`}>
              <PiArrowRightThin className="text-3xl font-light" />
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
}
