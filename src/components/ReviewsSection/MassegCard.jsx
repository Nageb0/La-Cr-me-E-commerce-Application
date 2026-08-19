import { Star } from "lucide-react";
import { useDarkMode } from "../../Store/store";

export default function MassegCard() {
  const { value: isDark } = useDarkMode();
  return (
    <div className="flex items-center justify-center px-2 sm:px-4">
      <div className="relative rounded-3xl p-0.5 
                dark:bg-linear-to-r dark:from-[#ff66c4] dark:via-[#ff93d5] dark:to-[#ffe375]
                group  transition-shadow duration-500
    hover:dark:[box-shadow:0_0_30px_#ff66c4,0_0_20px_#ff93d5,0_0_10px_#ffe375]">
        <div
          className="w-full  max-w-[280px] sm:max-w-[320px] md:max-w-md
 relative group"
        >
          {/* Main Card */}
          <div
            className="
            bg-text dark:bg-lark-color 
            rounded-3xl
           pt-14 sm:pt-20
pb-5 sm:pb-8
px-4 sm:px-8

            border-2 border-whitee dark:border-0
            transition-all duration-300 ease-out
            group-hover:-translate-y-1
            group-hover:shadow-2xl
          "
          >
            <div className="flex flex-col items-center text-center space-y-4 sm:space-y-6">
              {/* Name */}
              <h2 className="text-base sm:text-xl md:text-2xl font-bold tracking-wide text-whitee">
                KAI MONROE
              </h2>

              {/* Text */}
              <p className="text-[13px] xl:text-[16px] text-whitee leading-relaxed">
                Shopping at Celestial Chic has been a delightful experience from
                start to finish. Their collections are a breath of fresh air,
                showcasing a perfect mix of modern flair and classic
                sophistication.
              </p>

              {/* Stars */}
              <div className="flex gap-1.5 sm:gap-2 justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="w-4 h-4 md:w-6 md:h-6 transition-transform hover:scale-110"
                    fill="#eec600"
                    stroke="#eec600"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Avatar */}
          <div
            className="
            absolute
            -top-6 md:-top-8 lg:-top-10
            left-1/2 -translate-x-1/2
            w-16 h-16 md:w-24 md:h-24
            rounded-full
            bg-white
            dark:bg-linear-to-r dark:from-[#ff66c4] dark:via-[#ff93d5] dark:to-[#ffe375]
            flex items-center justify-center
            shadow-md
            border-2 border-[#A89968]
            transition-all duration-300 ease-out
            group-hover:-translate-y-2
          "
          >
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full  bg-text dark:bg-lark-font flex items-center justify-center">
              <svg
                className="w-6 h-6 md:w-10 md:h-10 text-whitee dark:text-dark-color-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke={isDark ? "#ff66c4" : "#fff8f0"}
                strokeWidth="1.5"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
