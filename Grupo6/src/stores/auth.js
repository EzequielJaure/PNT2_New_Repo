import { defineStore } from "pinia";

const storedUser = JSON.parse(localStorage.getItem("cine-user") || "null");

// Store de autenticacion simple: persiste el usuario actual en localStorage.
export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: storedUser
  }),
  getters: {
    // Indica si existe un usuario guardado en la sesion actual.
    isLoggedIn: (state) => Boolean(state.user),

    // Indica si el usuario actual tiene permisos de administrador.
    isAdmin: (state) => Boolean(state.user?.isAdmin)
  },
  actions: {
    // Guarda los datos del usuario en el store y en localStorage.
    login({ name, dni, isAdmin = false }) {
      this.user = {
        name: name.trim(),
        dni: dni.trim(),
        isAdmin: Boolean(isAdmin)
      };
      localStorage.setItem("cine-user", JSON.stringify(this.user));
    },

    // Cierra la sesion y elimina el usuario guardado localmente.
    logout() {
      this.user = null;
      localStorage.removeItem("cine-user");
    }
  }
});
