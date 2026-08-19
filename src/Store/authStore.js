import { create } from "zustand";

// ===================================================
// Helper: نجيب الـ user من localStorage أو sessionStorage
// ===================================================
const getStoredUser = () => {
  try {
    const fromLocal = localStorage.getItem("user");
    if (fromLocal) return JSON.parse(fromLocal);
    const fromSession = sessionStorage.getItem("user");
    if (fromSession) return JSON.parse(fromSession);
  } catch {
    return null;
  }
  return null;
};

const getStoredToken = () => {
  return localStorage.getItem("token") || sessionStorage.getItem("token") || null;
};

// ===================================================
// Zustand Auth Store
// ===================================================
export const useAuthStore = create((set) => ({
  user: getStoredUser(),   // { username, email, id, ... }
  token: getStoredToken(),
  isLoggedIn: !!getStoredToken(),

  // يتعملها call بعد الـ login مباشرة
  setAuth: (userData, token, rememberMe) => {
    if (rememberMe) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));
    } else {
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("user", JSON.stringify(userData));
    }
    set({ user: userData, token, isLoggedIn: true });
  },

  // logout
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    set({ user: null, token: null, isLoggedIn: false });
  },
}));