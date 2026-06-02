import { createRouter, createWebHistory } from "vue-router";

import Home from "../views/Home.vue";
import Peliculas from "../views/Peliculas.vue";
import Reservas from "../views/Reservas.vue";
import Login from "../views/Login.vue";
import Admin from "../views/Admin.vue";

import { useAuthStore } from "../stores/auth";

const routes = [
  {
    path: "/",
    component: Home
  },
  {
    path: "/peliculas",
    alias: "/Peliculas",
    component: Peliculas
  },
  {
    path: "/reservas",
    alias: "/Reservas",
    component: Reservas
  },
  {
    path: "/login",
    component: Login
  },
  {
    path: "/admin",
    component: Admin,
    meta: { requiresAdmin: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Guard de admin: si no esta logueado o no es admin lo mandamos al login
router.beforeEach((to) => {
  if (to.meta.requiresAdmin) {
    const authStore = useAuthStore();
    if (!authStore.isAdmin) {
      return { path: "/login" };
    }
  }
});

export default router;
