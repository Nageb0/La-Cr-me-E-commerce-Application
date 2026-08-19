import { useActivePage } from "../Store/store";

export default function usePagination(productTotal, productPerPage) {
  const { value: activePage, setActivePage } = useActivePage();

  const totalPages =
    productTotal && productPerPage
      ? Math.ceil(productTotal / productPerPage)
      : 0;

  const prev = () => {
    if (activePage > 1) setActivePage(activePage - 1);
  };

  const next = () => {
    if (activePage < totalPages) setActivePage(activePage + 1);
  };

  const getPageNumbers = () => {
    let pages = [];

    if (!totalPages) return pages;

    if (totalPages <= 4) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);

      if (activePage > 4) pages.push("ellipsis-left");

      let start = Math.max(2, activePage - 1);
      let end = Math.min(totalPages - 1, activePage + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      if (activePage < totalPages - 3) pages.push("ellipsis-right");

      pages.push(totalPages);
    }

    return pages;
  };

  return {
    activePage,
    totalPages,
    pages: getPageNumbers(),
    prev,
    next,
    goTo: setActivePage,
  };
}
