import { BrowserRouter, Route, Routes } from "react-router-dom";
import LayOut from "./components/LayOut";
import Home from "./Pages/Home";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact";
import Menu from "./Pages/MenuPage/Menu";
import { useDarkMode } from "./Store/store";
import Login from "./components/Login";
import { Toaster } from "react-hot-toast";
import ResetPassword from "./components/ResetPassword";
import ForgetPassword from "./components/ForgetPassword";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import UseGoogleAuth from "./hooks/UseGoogleAuth";
import MyOrder from "./components/MyOrder";
import GoogleAuthCallback from "./components/Googleauthcallback";
// import SignUp from "./components/SignUp";

export default function App() {
  const { value: isDark } = useDarkMode();
  return (
    <div className={`${isDark ? "dark:bg-dark-color" : "bg-whitee"} `}>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            fontSize: "16px",
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LayOut />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="menu" element={<Menu />} />
            <Route path="product/:productId" element={<ProductDetails />} />
            <Route path="my-orders" element={<MyOrder />} />
          </Route>
          {/* <Route path="signup" element={<SignUp />} /> */}
          <Route path="login" element={<Login />} />
          <Route path="/forget-password" element={<ForgetPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/auth/google/callback" element={<GoogleAuthCallback />} />
          <Route path="*" element={<h1>404 Error</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

// initial={{y:50 , opacity : 0}}
// animate = {{y : 0 , opactiy : 1 , transtion : {duration : 0.5 , delay : index * 0.1}}}
