import { useEffect, useState } from "react";
import { ShopRepo } from "../Api/ShopRepo";
import { useActivePage } from "../Store/store";

export default function useProducts( selectedCategories) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productTotal, setProductTotal] = useState(0);
  const [productPerPage] = useState(8);
  const { value: activePage } = useActivePage();
  useEffect(() => {
    console.log(selectedCategories)
    setLoading(true);
    ShopRepo.product_index(activePage, productPerPage, selectedCategories).then(
      (res) => {
        setProductTotal(res.total);
        setProducts(res.data);
        setLoading(false);
      },
    );
  }, [activePage, productPerPage, selectedCategories]);
  return { loading, products, productTotal, productPerPage,};
}
