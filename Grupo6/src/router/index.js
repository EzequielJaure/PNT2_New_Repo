import { createRouter, createWebHistory } from "vue-router";

import Home from "../views/Home.vue";
import Home2 from "../views/Home2.vue";
import Home3 from "../views/Home3.vue";
import Home4 from "../views/Home4.vue";

const routes = [
  {
    path: "/",
    component: Home
  },
  {
    path: "/home2",
    component: Home2
  },
  {
    path: "/home3",
    component: Home3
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