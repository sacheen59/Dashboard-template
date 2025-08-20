import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      isLoggedIn: false,
      register: () => {
        // register logic
        set({ isLoggedIn: true });
        localStorage.setItem("isLoggedIn", true);
      },
      login: () => {
        set({ isLoggedIn: true });
        localStorage.setItem("isLoggedIn", true);
      },
      logout: () => {
        set({ isLoggedIn: false });
        localStorage.removeItem("isLoggedIn");
      },
      handlePasswordReset: () => {},
      handlePasswordResetEmail: () => {},
      handleOTP: () => {},
      handleSetNewPassword: () => {},
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({ isLoggedIn: state.isLoggedIn }),
    }
  )
);

export default useAuthStore;
