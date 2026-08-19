
import { getCategories } from "./modules/Categories";
import { createOrder } from "./modules/createOrder";
import { createOrderItems } from "./modules/createOrderItems";
import { forgetPassword } from "./modules/ForgetPass";
import { googleCallback } from "./modules/Googleauth";
import { LoginUser } from "./modules/LoginUser";
import { MyOrders } from "./modules/orders";
import { getProducts } from "./modules/Product";
import { productDetails } from "./modules/ProductDetails";
import { createReview, getUserReview, productReview, updateReview } from "./modules/Rating";
import { getRelatedProducts } from "./modules/relatedProducts";
import { resetPass } from "./modules/ResetPass";
import { UserSignUp } from "./modules/UserSignUp";

export const ShopRepo = {
  product_index: async (page, pageSize, filtersIds = []) => {
    return await getProducts(page, pageSize, filtersIds);
  },

  Category_index: async () => {
    return await getCategories();
  },
  SignUp_User: (values) => UserSignUp(values),

  Login_User: (values) => LoginUser(values),

  Forget_Pass: (values) => forgetPassword(values),

  Reset_Pass: (code, values) => resetPass(code, values),

  Get_User_Review: (userId , productId) => getUserReview(userId , productId),

  Create_Review: (rating, comment , userId, productId) =>createReview(rating, comment , userId, productId),

  Update_Review: (reviewId, comment , rating) => updateReview(reviewId, rating , comment),

  Product_Details: (productId) => productDetails(productId),
  
  Get_Related_Products: ( categoryId) => getRelatedProducts( categoryId),

  Product_Reviews : (productId) => productReview (productId),

  My_Order : () => MyOrders(),

  Create_Order : (orderData) => createOrder(orderData),

  Create_Order_Items : (items) => createOrderItems(items),

  Google_Callback : (accessToken) => googleCallback(accessToken)
};
