import React from "react";
import Section1 from "./Section1";
import Section2 from "./Section2";
import { useDarkMode } from "../../Store/store";

export default function About() {
  const { value : isDark} = useDarkMode()
  return (
    <div className={`${isDark ? 'dark:bg-dark-color' : 'bg-whitee'} w-full h-full`}>
      <Section1 />
      <Section2 />
    </div>
  );
}
