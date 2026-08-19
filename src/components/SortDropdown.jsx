export default function SortDropdown() {
 const SelectClass = `
  select select-sm rounded-3xl 
  text-[8px] xl:text-[14px] xl:w-40 
  
  // Light Mode
  bg-whitee 
  text-[#8b313c] 
  border-3 
  border-lightt
  
  // Dark Mode - مع لمسة gradient
  dark:bg-lark-color 
  dark:text-lark-font 
  dark:border-2
  dark:border-lark-font
  dark:bg-gradient-to-r 
  dark:from-lark-color 
  dark:via-lark-color 
  dark:to-lark-color
  dark:hover:border-dark-color-icon
  
  // Focus States
  focus:bg-lightt
  focus:text-whitee 
  focus:outline-none 
  focus:ring-2 
  focus:ring-[#8b313c]
  
  dark:focus:bg-dark-color-icon 
  dark:focus:text-dark-color 
  dark:focus:ring-2
  dark:focus:ring-dark-color-icon
  dark:focus:shadow-lg
  dark:focus:shadow-dark-color-icon/30
  
  // Transitions
  font-semibold 
  transition-all 
  duration-300 
  cursor-pointer
  
  // Shadow في الدارك موود
  dark:shadow-2xl
  dark:shadow-dark-color-icon/10
`;
  return (
    <div className="flex items-center py-3 justify-between w-full">
      {/* Left side */}
      <div className="flex gap-4">
        <select defaultValue="Shape" className={SelectClass}>
          <option disabled>Shape</option>
          <option>Round</option>
        </select>

        <select defaultValue="Flavor" className={SelectClass}>
          <option disabled>Flavor</option>
          <option>Chocolate</option>
          <option>Vanilla</option>
          <option>Fruit</option>
        </select>
      </div>

      {/* Right side */}
      <div>
        <select defaultValue="Sort" className={SelectClass}>
          <option disabled>Sort</option>
          <option>Best Selling</option>
          <option>Price Low To High</option>
          <option>Price High To Low</option>
        </select>
      </div>
    </div>
  );
}
