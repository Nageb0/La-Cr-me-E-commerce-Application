import { FileMinus } from "lucide-react";
import React from "react";
import { RiCloseLine } from "react-icons/ri";
import { Link, useNavigate } from "react-router-dom";
import { normalizeImageUrl } from "../helpers/normalizeImageUrl";

export default function CardShopCart({
  el,
  removeFromCart,
  increase,
  reset,
  clearCart,
  deCrease,
  closeCart,
}) {
  const rawUrl = el.img?.[0]?.url;
  const imgUrl = normalizeImageUrl(rawUrl);
  const navigate = useNavigate();
  return (
    <div className="">
      {" "}
      <div className="p-2 flex flex-1 min-h-0 w-full">
        <div className="flex w-full">
          <div className="flex justify-between items-center p-4 bg-lightt dark:bg-dark-color dark:shadow-[0_0_25px_rgba(255,135,209,0.3)] rounded-xl w-full gap-4 flex-wrap">
            <div className="flex items-center gap-2 md:gap-4  text-black flex-1 min-w-0">
              <button
                onClick={() => {
                  navigate(`/product/${el?.documentId}`);
                  closeCart();
                }}
                className=" shrink-0 w-[45px] h-[45px] md:w-20 md:h-20 cursor-pointer rounded-lg overflow-hidden bg-gray-100"
              >
                <img
                  rel="preloud"
                  src={imgUrl}
                  className="w-full h-full object-cover"
                />
              </button>

              <div className="flex md:block flex-col gap-1 md:justify-between items-center min-w-0">
                <h2 className="text-[12px] md:text-[15px] lg:text-[16px] xl:text-xl text-whitee font-semibold truncate">
                  {el?.name}
                </h2>
                <p className="text-[15px] text-whitee lg:text-[16px] flex md:hidden font-semibold">
                  {el?.price} EGP
                </p>
                <p className=" hidden md:text-[13px] lg:text-[14px] text-gray-100 mt-0 md:mt-2 line-clamp-1 md:line-clamp-2">
                  {el?.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col text-whitee items-end gap-2 shrink-0">
              <div className="flex items-center gap-2.5 md:gap-5">
                <p className="text-[10px] hidden md:flex md:text-xl font-semibold">
                  {el?.price} EGP
                </p>
                <button
                  onClick={() => removeFromCart(el.documentId)}
                  className="p-1 rounded-md hover:bg-gray-100"
                >
                  <RiCloseLine className="text-[15px] md:text-2xl" />
                </button>
              </div>

              <div className="flex flex-row gap-1.5 md:gap-3">
                {/* <button
                            onClick={() => reset(el.documentId)}
                            className=" text-white p-1 md:p-2 text-center font-semibold text-[8px] md:text-sm w-8 md:w-15 cursor-pointer rounded-xl bg-black hover:text-black hover:bg-gray-100"
                          >
                            Reset
                          </button> */}
                <button
                  onClick={() => deCrease(el.documentId)}
                  className=" text-whitee hover:text-text text-[10px] md:text-lg xl-text-7xl cursor-pointer rounded-[10px] md:rounded-xl w-5 h-5 md:w-8 md:h-8 text-center hover:bg-whitee"
                >
                  - {/* <FileMinus className="text-center w-full" /> */}
                </button>
                <p className="p-1 md:p-2 w-5 md:w-8 border text-[10px] text-center text-whitee font-bold border-whitee rounded-[10px] md:rounded-xl">
                  {el.qty}
                </p>
                <button
                  onClick={() => increase(el.documentId)}
                  className=" text-whitee hover:text-text text-[10px] md:text-lg xl-text-7xl cursor-pointer rounded-[10px] md:rounded-xl w-5 h-5 md:w-8 md:h-8 text-center hover:bg-whitee"
                >
                  + {/* <GrFormAdd className="text-center w-full" /> */}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
