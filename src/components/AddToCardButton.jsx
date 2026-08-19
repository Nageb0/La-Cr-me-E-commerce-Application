import { ShoppingBasket } from "lucide-react";
import { useDarkMode, useShopCart } from "../Store/store";
import toast from "react-hot-toast";

export default function AddToCardButton({el}) {
  const {addToCart , items} = useShopCart()
  const {value : isDark} = useDarkMode()
  return (
    <button onClick={() => {
      const isExisting = items.find(i => i.documentId === el.documentId )
      addToCart(el);
      const existingMessage = isExisting ? "Quantity Updated " : "Added Successfully !";
      if (isDark) {
        toast(existingMessage,
  {
    style: {
      borderRadius: '10px',
      // background: '#22203A',
      background: "linear-gradient(90deg, #ff66c4 0%, #ff93d5 45%,#ffe375 100%)",
      color: '#fff' ,
      fontWeight: "700",
fontSize: "14px",
letterSpacing: "0.5px",
    },
  }
) 
      } else {
        toast(existingMessage, {
  style: {
    padding: '8px',
    color: '#8b313c',
  },
  iconTheme: {
    primary: '#a93b4b',
    secondary: '#fff8f0',
  },
});
      }
      
    }} className=" w-full capitalize flex justify-center items-center gap-3 p-3 mt-0 md:mt-3 bg-lightt
     text-white dark:text-dark-color dark:bg-linear-to-r dark:from-[#ff87d1] dark:to-[#ffe168] dark:shadow-[0_0_35px_rgba(255,135,209,0.5)] rounded-2xl font-semibold text-[12px] md:text-[15px] lg:text-[17px] xl:text-[25px] ">
      add to Card
      <ShoppingBasket className='text-whitee dark:text-dark-color' />
    </button>
  );
}
