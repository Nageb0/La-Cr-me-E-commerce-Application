// import { Link } from "react-router-dom";

export default function SearchInput() {
  return (
    <div className="relative w-full lg:w-48 xl:h-10 xl:w-80">
      <input
        type="text"
        placeholder="Search ..."
        className="input placeholder-shown:pl-9 text-[14px] xl:text-[16px] rounded-full p-3 xl:p-4 w-full dark:focus:outline-dark-color-icon focus:outline-lightt bg-[#F5F5F5] dark:bg-lark-color text-black dark:text-white"
      />
      <div className="absolute top-full left-0 right-0 bg-whitee shadow-lg z-50">
        {/* <div className="p-3 text-gray-500 text-center">Searching...</div> */}
        {/* <div className="max-h-60 overflow-y-auto">
          <Link className="block p-3 hover:bg-gray-100 text-[11px] md:text-[15px] lg:text-[13px] xl:text-[15px]  text-black border-b border-gray-300"></Link>
        </div> */}
      </div>
    </div>
  );
}