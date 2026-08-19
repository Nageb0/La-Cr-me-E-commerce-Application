import { Link } from "react-router-dom";
import { useDarkMode, useShopCart } from "../Store/store";
import { BsHandbag } from "react-icons/bs";
import { IoIosArrowRoundForward } from "react-icons/io";
import ModalCard from "./CardShopCart";
import CardShopCart from "./CardShopCart";
import { ShoppingBasket } from "lucide-react";
import useCheckOut from "../hooks/useCheckOut";
import { RiCloseCircleFill } from "react-icons/ri";
export default function SideCart() {
  const {
    value,
    items,
    addToCart,
    removeFromCart,
    increase,
    deCrease,
    reset,
    clearCart,
    getTotalPrice,
    getShippingPrice,
    getFinalTotal,
    closeCart,
  } = useShopCart();
  const { value: isDark } = useDarkMode();
  const subtotal = getTotalPrice();
  const shipping = getShippingPrice();
  const total = getFinalTotal();
  const { handleCheckOut } = useCheckOut();
  return (
    <div className="">
      <div onClick={closeCart} className="drawer drawer-end">
        <input
          id="my-drawer-5"
          checked={value}
          readOnly
          type="checkbox"
          className="drawer-toggle"
        />
        <div className="drawer-side z-9999">
          <label
            htmlFor="my-drawer-5"
            aria-label="close sidebar"
            className="drawer-overlay bg-black/60 z-9998"
          ></label>

          <div
            onClick={(e) => e.stopPropagation()}
            className="menu bg-whitee z-9999 p-0 m-0 rounded-tl-3xl rounded-bl-3xl dark:text-dark-color dark:bg-lark-color flex flex-col h-screen w-full md:w-[500px] lg:max-w-[550px]"
          >
            <div className="flex w-full shrink-0 bg-lightt rounded-bl-3xl rounded-tl-3xl  rounded-br-3xl justify-between items-center p-8 dark:bg-dark-color">
              <div className="flex gap-3 xl:gap-4 justify-center items-center">
                <ShoppingBasket className="text-whitee dark:text-lark-font w-4.5 h-4.5 md:w-5.5 md:h-5.5 xl:w-8 xl:h-8" />

                <h6
                  className={`${isDark ? `gradient-short-text` : `text-whitee `} text-[18px] md:text-[25px] xl:text-3xl  font-semibold`}
                >
                  My Cart
                </h6>
                <span className=" bg-whitee dark:shadow-[0_0_20px_rgba(255,135,209,1.3)] dark:text-lark-font dark:bg-dark-color-icon text-text rounded-sm xl:rounded-lg w-4 h-4 xl:min-w-6 xl:h-6 px-1 text-[10px] xl:text-[13px] flex justify-center items-center font-bold">
                  {items.length}
                </span>
              </div>
              <button className=" cursor-pointer" onClick={() => closeCart()}>
                <RiCloseCircleFill className=" group-hover:-translate-y-1 duration-150 transition ease-in w-6 h-6 md:w-4.5 md:h-4.5 xl:w-6 xl:h-6 text-white w-" />
              </button>
            </div>
            <div className="m-2 p-1 md:p-2 flex-1 bg-whitee flex flex-col dark:bg-lark-color rounded-2xl dark:text-lark-font text-text min-h-0 overflow-y-auto">
              {items.map((el) => {
                return (
                  <CardShopCart
                    el={el}
                    removeFromCart={removeFromCart}
                    increase={increase}
                    reset={reset}
                    clearCart={clearCart}
                    deCrease={deCrease}
                    key={el.documentId}
                    closeCart={closeCart}
                  />
                );
              })}
            </div>

            <div className="text-whitee shrink-0 bg-lightt dark:bg-dark-color dark:text-lark-font rounded-bl-3xl rounded-tl-3xl rounded-tr-3xl">
              <div className="p-5 space-y-4">
                <div className="flex justify-between text-[10px] md:text-[12px]">
                  <span>Subtotal</span>
                  <span>{subtotal} EGP</span>
                </div>

                <div className="flex justify-between text-[10px] md:text-[12px]">
                  <span>Shipping</span>

                  <span>
                    {subtotal === 0
                      ? 0
                      : subtotal >= 1000
                        ? "Free"
                        : `${shipping} EGP`}
                  </span>
                </div>

                <div className="flex justify-between text-[15px] md:text-xl font-bold">
                  <span>Total</span>
                  <span>{total} EGP</span>
                </div>
                <button
                  onClick={handleCheckOut}
                  className="w-full dark:text-dark-color dark:shadow-[0_0_35px_rgba(255,135,209,0.5)] dark:bg-linear-to-r
                 dark:from-[#ff87d1] dark:to-[#ffe168] capitalize text-lightt bg-whitee p-2 md:p-4 rounded-4xl font-semibold text-[15px] md:text-2xl"
                >
                  check out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
