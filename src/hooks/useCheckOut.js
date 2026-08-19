import React from "react";
import { useShopCart } from "../Store/store";
import { useAuthStore } from "../Store/authStore";
import toast from "react-hot-toast";
import { ShopRepo } from "../Api/ShopRepo";
import { generateWhatsappMessage, openWhatsapp } from "./useWhatsAppMassage";


export default function () {
  const { items, getFinalTotal, clearCart } = useShopCart();
  const { user } = useAuthStore();
console.log(user)
  const handleCheckOut = async () => {
    try {
      if (items.length === 0) {
        toast.error("Cart is empty");
        return;
      }

      // تجهيز الاوردر

      const orderData = {
        user: user.documentId,
        phone: user.phone,
        total: getFinalTotal(),
        OrderStatus: "pending",
        whatsappSent: false,
      };
console.log(orderData);
      // نعمل الاوردر

      const order = await ShopRepo.Create_Order(orderData);

      // تجهيز order item

      const orderItem = items.map((item) => ({
        order: order.documentId,
        product: item.documentId,
        quantity: item.qty,
        priceAtOrder: item.price,
      }));
console.log(orderItem);
console.log(order);

      // نحفظ المنتجات

      await ShopRepo.Create_Order_Items(orderItem);

      // نجهز الرساله

      const message = generateWhatsappMessage(
        user,
        items,
        getFinalTotal(),
        order.documentId,
      );

      openWhatsapp(message);

      clearCart();

        toast.success("Order Created Successfully");

    } catch(error){
         console.log(error.response?.data);

      toast.error("Something went wrong");
    }
  };

  return {handleCheckOut,};
}
