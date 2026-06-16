import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";

import "./style.css";

// Punto de entrada: conecta Vue con Pinia, router y estilos globales.
createApp(App).use(createPinia()).use(router).mount("#app");
