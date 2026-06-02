import { defineStore } from "pinia";

const storedUser = JSON.parse(localStorage.getItem("cine-user") || "null");

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: storedUser
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.user),
    isAdmin: (state) => Boolean(state.user?.isAdmin)
  },
  actions: {
    login({ name, dni, isAdmin = false }) {
      this.user = {
        name: name.trim(),
        dni: dni.trim(),
        isAdmin: Boolean(isAdmin)
      };
      localStorage.setItem("cine-user", JSON.stringify(this.user));
    },
    logout() {
      this.user = null;
      localStorage.removeItem("cine-user");
    }
  }
});
