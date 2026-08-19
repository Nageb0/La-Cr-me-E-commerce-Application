

export default function Pagination({
  pages,
  activePage,
  prev,
  next,
  goTo,
  totalPages,
}) {
  return (
    <div className="join w-full flex justify-center border-0 items-center gap-0.5 sm:gap-1 xl:gap-1.5 p-0.5 sm:p-1 xl:p-2 flex-wrap">
      {activePage > 1 && (
        <button
          onClick={prev}
          className="join-item btn border-0 rounded-[20px] text-whitee bg-text dark:bg-lark-color dark:text-dark-color-icon text-[10px] sm:text-xs xl:text-sm px-2 sm:px-3"
        >
          «
        </button>
      )}

      {pages.map((page, index) =>
        page === "ellipsis-left" || page === "ellipsis-right" ? (
          <span
            key={index}
            className="px-1 sm:px-2 text-text text-center dark:text-dark-color-icon text-xs md:text-[22px]"
          >
            …
          </span>
        ) : (
          <button
            key={index}
            className={`join-item btn ${
              activePage === page
                ? "btn-active bg-whitee text-[10px] dark:bg-lark-color dark:text-lark-font dark:border-dark-color-icon sm:text-xs xl:text-sm font-semibold rounded-[10px] border-3 border-text text-text"
                : "bg-text dark:bg-lark-color dark:text-lark-font border-0 text-[10px] sm:text-xs xl:text-sm rounded-[10px] text-whitee"
            } px-2 sm:px-3`}
            onClick={() => goTo(page)}
          >
            {page}
          </button>
        ),
      )}

      {activePage < totalPages && (
        <button
          onClick={next}
          className="join-item btn border-0 rounded-[20px] text-whitee bg-text dark:bg-lark-color dark:text-dark-color-icon text-[10px] sm:text-xs xl:text-sm px-2 sm:px-3"
        >
          »
        </button>
      )}
    </div>
  );
}
