import Pagination from "../../components/Pagination";
import ProductCard from "../../components/ProductCard";
import usePagination from "../../hooks/usePagination";
import useProducts from "../../hooks/useProducts";
import useCategories from "../../hooks/useCategories";
import Categories from "./Categories";
import ProductCardSkeleton from "../../components/ProductLoading/product-card-skeleton";
import { SkeletonTheme } from "react-loading-skeleton";
import SortDropdown from "../../components/SortDropdown";
import { useCategoriesStore } from "../../Store/store";
// import SortDropdown from "../../components/SortDropdown";

export default function ProductView() {
const {
  category,
  selectedCategories,
  handleCategory,
  toggleCategory,
  openCategory,
} = useCategoriesStore();

  const { loading, products, productTotal, productPerPage } =
    useProducts(selectedCategories);

  const pagination = usePagination(productTotal, productPerPage);

  return (
    <div className=" flex justify-center items-center min-h-screen ">
      <div className=" p-3 flex flex-col  gap-10 justify-center items-center mx-auto">
        <SortDropdown />
        <div className="flex lg:flex-row flex-col justify-center flex-wrap lg:flex-nowrap w-full gap-15 items-start">
          <div className="w-full  lg:w-[256px] xl:min-h-[75vh]">
            <Categories
              handleCategory={handleCategory}
              toggleCategory={toggleCategory}
              category={category}
              openCategory={openCategory}
            />
          </div>

          <div className="flex-1 flex flex-col gap-5">
            <div
              className="grid 
  grid-cols-2
  md:grid-cols-3 
  xl:grid-cols-4 
  xl:min-h-[75vh] 
  dark:bg-lark-color 
  items-center justify-center
  p-3
  rounded-2xl 
  gap-3
  auto-rows-f
"
            >
              {loading
                ? Array.from({ length: 8 }).map((_, i) => (
                    <SkeletonTheme
                      key={i}
                      baseColor="var(--skeleton-base)"
                      highlightColor="var(--skeleton-highlight)"
                    >
                      <ProductCardSkeleton />
                    </SkeletonTheme>
                  ))
                : products.map((el) => <ProductCard key={el.id} el={el} />)}
            </div>

            <Pagination {...pagination} />
          </div>
        </div>
      </div>
    </div>
  );
}
