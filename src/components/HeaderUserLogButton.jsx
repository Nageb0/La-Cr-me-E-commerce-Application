import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDarkMode } from "../Store/store";
import {
  UserRound,
  ShoppingBag,
  User,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useAuthStore } from "../Store/authStore";

export default function HeaderUserLogButton() {
  const { isLoggedIn, user, logout } = useAuthStore();
  const { value: isDark } = useDarkMode();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // ✅ لما نضغط برا الـ dropdown يتقفل
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  // ====================================================
  // لو مش مسجل دخول → زرار Login عادي
  // ====================================================
  if (!isLoggedIn) {
    return (
      <Link to="/login">
        <UserRound
          className={`p-1 font-bold rounded-full w-7 h-7 md:w-8 md:h-8 cursor-pointer
          ${isDark ? "bg-lark-color text-dark-font" : "bg-white text-lightt"}`}
        />
      </Link>
    );
  }

  // ====================================================
  // لو مسجل دخول → اسمه + dropdown
  // ====================================================
  return (
    <div className="relative  " ref={dropdownRef}>
      {/* ✅ زرار اسم الـ user */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className={`flex items-center gap-2 px-5 lg:px-2 py-2 rounded-[10px] text-[15px] font-semibold cursor-pointer transition-all duration-200
  ${
    isDark
      ? "bg-clip-text text-transparent shadow- bg-[linear-gradient(90deg,#ff66c4_5%,#ff93d5_45%,#ffe375_100%)] hover:opacity-80"
      : "bg-white/20 hover:bg-white/30 text-white"
  }`}
      >
        {/* أول حرف من الاسم كـ avatar */}
        <span
          className={`w-6.5 h-6.5 rounded-full flex items-center justify-center text-xs font-bold
          ${isDark ? "bg-dark-color text-lark-font" : "bg-lightt text-whitee"}`}
        >
          {user?.username?.charAt(0).toUpperCase()}
        </span>

        <span className=" min-w-20 md:max-w-[100px] lg:w-20 xl:w-[100px] truncate">
          {user?.username}
        </span>

        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* ✅ Dropdown Menu */}
      {open && (
        <div
          className={`absolute right-0 mt-2 w-52 rounded-2xl shadow-xl border overflow-hidden z-50
            ${
              isDark
                ? "bg-lark-color border-white/10 text-lark-font"
                : "bg-whitee border-[#f0d0d5] text-lightt"
            }`}
        >
          {/* اسم الـ user وإيميله فوق الـ dropdown */}
          <div
            className={`px-4 py-3 border-b ${isDark ? "border-white/10 bg-white/5" : "border-[#f0d0d5] bg-[#fdf4f5]"}`}
          >
            <p className="font-bold text-sm truncate">{user?.username}</p>
            <p
              className={`text-xs truncate ${isDark ? "text-[#b5b5b5]" : "text-[#8a5560]"}`}
            >
              {user?.email}
            </p>
          </div>

          {/*  My Orders */}
          <Link
            to="/my-orders"
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 text-sm font-medium
              transition-colors duration-150
              ${isDark ? "hover:bg-white/10" : "hover:bg-[#fdf0f2]"}`}
          >
            <ShoppingBag
              className={`${isDark ? "text-dark-color-icon" : "text-lightt"} w-4 h-4`}
            />
            My Orders
          </Link>

        

          {/* ✅ Logout */}
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium
              border-t transition-colors duration-150 cursor-pointer
              ${
                isDark
                  ? "border-white/10 text-red-600 hover:bg-red-500/10"
                  : "border-[#f0d0d5] text-red-600 hover:bg-red-50"
              }`}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
