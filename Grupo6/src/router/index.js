import { createRouter, createWebHistory } from "vue-router";

// Router principal: registra las paginas y separa el flujo de reservas por pasos.
import Home from "../views/Home.vue";
import Peliculas from "../views/Peliculas.vue";
import Funciones from "../views/Funciones.vue";
import Asientos from "../views/Asientos.vue";
import Reservas from "../views/Reservas.vue";
import Login from "../views/Login.vue";
import Admin from "../views/Admin.vue";

import { useAuthStore } from "../stores/auth";

// Definicion central de rutas: cada paso de reserva tiene su propia view.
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
    path: "/peliculas/:movieId/funciones",
    component: Funciones
  },
  {
    path: "/peliculas/:movieId/funciones/:time/asientos",
    component: Asientos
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
// Revisa cada navegacion y protege las rutas que requieren permisos de administrador.
router.beforeEach((to) => {
  if (to.meta.requiresAdmin) {
    const authStore = useAuthStore();
    if (!authStore.isAdmin) {
      return { path: "/login" };
    }
  }
});

export default router;
