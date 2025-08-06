import { create } from "zustand";

const useUserStore = create((set) => ({
  username: "",
  isLoggedin: false,
  login: (name) => set({ username: name, isLoggedin: true }),
  logout: () => set({ username: "", isLoggedin: false }),
}));

export default useUserStore;
