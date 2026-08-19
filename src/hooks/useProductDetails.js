import { useEffect, useState } from "react";
import { ShopRepo } from "../Api/ShopRepo";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

export default function useProductDetails() {
  const [productDetail, setProductDetail] = useState({});
  const [selectImg, setSelectImg] = useState([]);
  const navigate = useNavigate();
  const {productId} = useParams()
 const [relatedProduct , setRelatedProduct] = useState([])
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  ShopRepo.Product_Details(productId).then((res) => {
    const pd = res.data || {};
    setProductDetail(pd);

    const imgs = pd?.img || [];
    if (imgs && imgs.length > 0) {
      setSelectImg(imgs[0]);
    } else {
      setSelectImg(null);
    }

    // ✅ جيب الـ categoryId من المنتج نفسه
    const categoryId = pd?.category?.documentId;
    if (categoryId) {
      ShopRepo.Get_Related_Products(categoryId).then((res) => {
        setRelatedProduct(res);
      }).catch((err) => {
        console.log(err);
      });
    }

  }).catch((err) => {
    toast.error("Some Thing Wrong");
    navigate("*");
    console.log(err);
  });
}, [navigate, productId]);

  const handleBack = () => {
    window.history.back();
  };
  return {
    relatedProduct,
    productDetail,
    selectImg,
    setSelectImg,
    loading,
    handleBack,
  };
}
