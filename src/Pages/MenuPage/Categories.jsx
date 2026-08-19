import { MdArrowDropDown, MdOutlineArrowRight } from "react-icons/md";
import { useDarkMode } from "../../Store/store";

export default function Categories({category,handleCategory,toggleCategory,openCategory,}) {
  const {value : isDark } =useDarkMode()
  return (
    <div>
      <div className="collapse collapse-arrow  ">
        <input type="checkbox" name="my-accordion-2"  />
        <div className={`${isDark ? 'gradient-text border-dark-color-icon shadow-dark-color-icon shadow-2xl' : 'border-lightt text-lightt'} 
        collapse-title text-[15px] md:text-[15px] xl:text-[32px] font-semibold border-b pb-2 w-full`}>
          Categories
        </div>
        <div className="collapse-content bg-whitee dark:bg-lark-color">
          {category?.map((el) => (
            <div key={el.id} className="w-full">
              {/* Main category */}

              <div
                onClick={() => toggleCategory(el.id)}
                className="flex justify-between text-[13px] items-center cursor-pointer p-2 font-bold dark:text-dark-font text-lightt rounded"
              >
                <div className="flex gap-2 items-center">
                  <input
                    type="checkbox"
                    className="checkbox text-lightt dark:text-dark-color-icon text-2xl  border-2 dark:border-dark-color-icon border-lightt "
                    onChange={() => handleCategory(el.documentId)}
                  />
                  {el.categoryName}
                </div>

                {/* الأيقونة بدل الإيموجي */}
                {el.subcategories?.length > 0 && (
                  <span>
                    {openCategory === el.id ? (
                      <MdArrowDropDown size={30} />
                    ) : (
                      <MdOutlineArrowRight size={30} />
                    )}
                  </span>
                )}
              </div>

              {/* Subcategories */}
              {openCategory === el.id &&
                el.subcategories?.map((sub) => (
                  <label
                    key={sub.id}
                    className="flex gap-2 items-center p-1 ml-6 font-semibold dark:text-dark-font text-lightt rounded"
                  >
                    <input
                      type="checkbox"
                      className="checkbox checkbox-sm dark:text-amber-300  text-lightt border-2 dark:border-amber-300 border-lightt"
                      onChange={() => handleCategory(sub.documentId)}
                    />
                    {sub.subcategoryName}
                  </label>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
