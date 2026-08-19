import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import StickyHeader from "./StickyHeader"
import { useSideHeader, useWichListModal } from "../Store/store";
import WichListModal from "./WichListModal";
import SideCart from "./SideCart";
import SideHeader from "./SideHeader";
import useCategories from "../hooks/useCategories";
export default function LayOut() {
  const { value } = useWichListModal();
    useCategories();
  return (
    <div>
      <Header />
      {value && <WichListModal />}
       <SideHeader />
       <SideCart />
      <StickyHeader />
      <Outlet />
      <Footer />
    </div>
  );
}
