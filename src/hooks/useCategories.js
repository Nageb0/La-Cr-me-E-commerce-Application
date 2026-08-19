import { useEffect } from "react";
import { ShopRepo } from "../Api/ShopRepo";
import { useCategoriesStore } from "../Store/store";

export default function useCategories() {
  const { category, setCategory } = useCategoriesStore();

  useEffect(() => {
    if (category.length === 0) {
      ShopRepo.Category_index().then(setCategory);
    }
  }, []);

  return null;
}