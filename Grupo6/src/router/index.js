import { createRouter, createWebHistory } from "vue-router";

import Home from "../views/Home.vue";
import Peliculas from "../views/Peliculas.vue";
import Reservas from "../views/Reservas.vue";
import Home4 from "../views/Home4.vue";
import Login from "../views/Login.vue";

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
    path: "/home4",
    component: Home4
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
