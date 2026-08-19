import { useEffect, useState } from "react";
import { ShopRepo } from "../Api/ShopRepo";
import toast from "react-hot-toast";

export const useAddReview = (userId, productId, refetch) => { // ✅ استقبل refetch
  const [louding , setLouding] = useState(false);
  const submitReview = async (values) => {
    setLouding(true)
    try {
      const { rating, comment } = values
      const res = await ShopRepo.Get_User_Review(userId, productId)
      const reviews = res.data

      if (reviews.length > 0) {
        await ShopRepo.Update_Review(reviews[0]?.id, rating, comment)
      } else {
        await ShopRepo.Create_Review(rating, comment, userId, productId)
      }

      toast.success("Review Added")
      refetch() // ✅ بعد ما يضيف يحدث الـ reviews
    } catch (err) {
      toast.error("Something Went Wrong !!")
      console.log(err)
    } finally {
      setLouding(false)
    }
  }

  return { submitReview, louding }
}
 {/* ------------------------------------------------------------------------------------------------------------------- */}
export const useProductReviews = (productId) => {
  const [reviews, setReviews] = useState([])
  const [average, setAverage] = useState(0)

  const fetchReviews = () => {
    if (!productId) return;
    ShopRepo.Product_Reviews(productId).then((res) => {
      const data = res.data ?? []
      setReviews(data)
      if (data.length > 0) {
        const avg = data.reduce((sum, r) => sum + r.rating, 0) / data.length
        setAverage(avg.toFixed(1))
      }
    })
  }

  useEffect(() => {
    fetchReviews()
  }, [productId])

  return { reviews, average, refetch: fetchReviews } // ✅ رجع refetch
}


