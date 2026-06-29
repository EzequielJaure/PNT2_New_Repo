import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Peliculas from "../views/Peliculas.vue";
import Funciones from "../views/Funciones.vue";
import Asientos from "../views/Asientos.vue";
import Reservas from "../views/Reservas.vue";
import Login from "../views/Login.vue";
import Admin from "../views/Admin.vue";
import { useAuthStore } from "../stores/auth";

const routes = [
  { path: "/", component: Home },
  { path: "/peliculas", alias: "/Peliculas", component: Peliculas },
  { path: "/peliculas/:movieId/funciones", component: Funciones },
  { path: "/peliculas/:movieId/funciones/:time/asientos", component: Asientos },
  { path: "/reservas", alias: "/Reservas", component: Reservas },
  { path: "/login", component: Login },
  { path: "/admin", component: Admin, meta: { requiresAdmin: true } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    return { path: "/login" };
  }
});

export default router;