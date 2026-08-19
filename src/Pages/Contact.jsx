import { useDarkMode } from "../Store/store"
import { MapPin, ArrowRight, Phone, Clock } from "lucide-react"

const branches = [
  {
    name: "Roxy",
    address: "6 El Sayed El Merghany St. Roxy",
    phone: "01000005604",
    hours: "8:00 am - 12:00 am",
  },
  {
    name: "El Hegaz",
    address: "76 El Hegaz St. infront Heliopolis Hospital",
    phone: "01000083588",
    hours: "8:00 am - 12:00 am",
  },
  {
    name: "Sheraton",
    address: "3 Khalid Ibn Walid St., Sheraton Buildings",
    phone: "01000005584",
    hours: "8:00 am - 12:00 am",
  },
  {
    name: "Teba",
    address: "Tiba Mall, 21 Anwar El Mofty St.",
    phone: "01000005536",
    hours: "8:00 am - 12:00 am",
  },
  {
    name: "Abu Dawood",
    address: "30 Abou Dawoud El Zahery St., Off Makram Ebeid",
    phone: "01000005539",
    hours: "8:00 am - 12:00 am",
  },
  {
    name: "Nahas",
    address: "42 Ali Amin St., Moustafa El Nahas Extension",
    phone: "01000097842",
    hours: "8:00 am - 12:00 am",
  },
  {
    name: "Shubra",
    address: "261 Shobra Street, beside Vodafone",
    phone: "01000071770",
    hours: "8:00 am - 12:00 am",
  },
  {
    name: "Silver Mall",
    address: "Silver Star Mall Al Feda, Mohamed Naguib Axis, Near Waterway",
    phone: "01000044493",
    hours: "8:00 am - 12:00 am",
  },
  {
    name: "Mahkama",
    address:
      "Town Square Mall, fifth settlement court, next to Silver Stars (Saudi) Behind Al Hamd Mall",
    phone: "01000065338",
    hours: "8:00 am - 12:00 am",
  },
]

function BranchCard({ branch, isDark }) {
  const accent = isDark ? "dark:text-lark-font" : "text-lightt"
  return (
    <div className="w-full bg-whitee dark:bg-dark-color border border-lightt/20 dark:border-lark-font/50 rounded-xl p-5 flex flex-col gap-3">
      {/* Name */}
      <div className="flex items-start gap-2">
        <MapPin className={`w-5 h-5 shrink-0 mt-0.5 ${accent}`} />
        <h3 className={`font-semibold text-lg leading-snug ${accent}`}>
          {branch.name}
        </h3>
      </div>

      {/* Address */}
      <p className="text-lightt dark:text-lark-font text-sm leading-relaxed -mt-1 ml-7">
        {branch.address}
      </p>

      {/* Get Direction */}
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          branch.address
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center gap-1.5 text-sm font-medium ml-7 hover:underline w-fit ${accent}`}
      >
        <ArrowRight className="w-4 h-4" />
        Get Direction
      </a>

      {/* Divider */}
      <hr className="border-lightt/20 dark:border-lark-font/50 mt-1" />

      {/* Phone + Hours */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <a
          href={`tel:${branch.phone}`}
          className="flex items-center gap-2 text-neutral-800 dark:text-neutral-200 text-sm hover:opacity-80 transition-opacity"
        >
          <Phone className={`w-4 h-4 ${accent}`} />
          {branch.phone}
        </a>
        <div className="flex items-center gap-2 text-neutral-800 dark:text-neutral-200 text-sm">
          <Clock className={`w-4 h-4 ${accent}`} />
          {branch.hours}
        </div>
      </div>
    </div>
  )
}

export default function Contact() {
  const { value: isDark } = useDarkMode()
  return (
    <section className="w-full bg-whitee dark:bg-dark-color gap-15 flex flex-col justify-center items-center">
      <div
        className={`${
          isDark
            ? "dark:bg-linear-to-r dark:from-[#ff87d1] dark:to-[#ffe168]"
            : "bg-linear-to-br/shorter from-lightt from-30% via-[#ae5863] to-[#a35a63]"
        } w-full flex justify-center items-center h-[30vh]`}
      >
        <div className=" container flex flex-col gap-4 justify-center items-center p-3 ">
          <h2 className="text-whitee dark:text-lark-color text-[10px] md:text-xl">
            Find Your Nearest Store
          </h2>
          <h1 className="text-whitee dark:text-dark-color text-4xl md:text-6xl font-semibold font-heroSectionFrist">
            Our Branches
          </h1>
        </div>
      </div>

      <div className=" container p-3 gap-15 flex flex-col">
        <div
          className={`${
            isDark
              ? "text-lark-font"
              : "text-lightt"
          } capitalize text-3xl md:text-5xl text-center md:text-left font-heroSectionFrist `}
        >
          All Branches
        </div>
        <div
          className={`${
            isDark ? "dark:bg-linear-to-r dark:from-[#ff87d1] dark:to-[#ffe168]" : "bg-lightt"
          } h-px rounded-2xl w-full`}
        ></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
          {branches.map((branch, i) => (
            <BranchCard key={i} branch={branch} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  )
}