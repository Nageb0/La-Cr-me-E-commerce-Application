import { ArrowBigDown } from "lucide-react";
import Details from "./Details";
import MoreSwiper from "./MoreSwiper";
import { motion } from "motion/react"
import RelatedSwiper from "./RelatedSwiper";
import AddReview from "../Reviews/AddReview";
import { useDarkMode } from "../../Store/store";
import { useState } from "react";
import useProductDetails from "../../hooks/useProductDetails";
import RatingModule from "../Reviews/RatingModule";
import { useProductReviews } from "../../hooks/useRating";
export default function ProductDetails() {
   const {productDetail , selectImg ,setSelectImg, relatedProduct , loading  , handleBack} = useProductDetails()
   const {reviews, average , refetch } = useProductReviews(productDetail?.documentId);
      const [openModal , setOpenModal] = useState(false)
  const {value : isDark} = useDarkMode()
  return (
    <div className=" w-full min-h-screen flex flex-col justify-center items-center gap-10">
      {openModal && <RatingModule refetch={refetch} productId={productDetail.id} setOpenModal={setOpenModal} />}
      <Details  reviews={reviews} average={average} productDetail={productDetail} selectImg={selectImg} setSelectImg={setSelectImg} loading={loading} handleBack={handleBack}/>
      
      <div className="flex justify-center items-center gap-3  w-full ">
        <p className={`${isDark ? `gradient-short-text` : `text-lightt`} text-[15px] lg:text-[25px] font-bold capitalize`}>have a look</p>
        <motion.div  animate={{ y: [0, -10, 0] }}
  transition={{
    duration: 1,
    repeat: Infinity,
    repeatType: "loop",
    ease: "easeInOut"
  }}><ArrowBigDown className="w-5 h-5 lg:w-8 lg:h-8 text-lightt dark:text-[#ffe375]" /></motion.div>
        
      </div>
      <AddReview openModal={openModal} setOpenModal={setOpenModal} />
      <MoreSwiper relatedProduct={relatedProduct}/>
      <RelatedSwiper />
    </div>
  );
}
