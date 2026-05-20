import { defineStore } from "pinia";

const storedUser = JSON.parse(localStorage.getItem("cine-user") || "null");

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: storedUser
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.user)
  },
  actions: {
    login({ name, dni }) {
      this.user = {
        name: name.trim(),
        dni: dni.trim()
      };
      localStorage.setItem("cine-user", JSON.stringify(this.user));
    },
    logout() {
      this.user = null;
      localStorage.removeItem("cine-user");
    }
  }
});
