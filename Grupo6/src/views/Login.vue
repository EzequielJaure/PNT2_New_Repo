<script setup>
// Vista de login: guarda usuario/DNI en el store y vuelve al flujo pedido.
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const name = ref(authStore.user?.name || "");
const dni = ref(authStore.user?.dni || "");
const isAdmin = ref(authStore.user?.isAdmin || false);
const error = ref("");

// Valida los datos del formulario, inicia sesion y redirige al destino correcto.
function login() {
  if (!name.value.trim()) {
    error.value = "Ingresa tu nombre.";
    return;
  }

  if (!/^\d{7,8}$/.test(dni.value.trim())) {
    error.value = "Ingresa un DNI valido de 7 u 8 numeros.";
    return;
  }

  authStore.login({
    name: name.value,
    dni: dni.value,
    isAdmin: isAdmin.value
  });

  // Si venia de una pantalla protegida, vuelve ahi; si no, usa el destino segun rol.
  router.push(route.query.redirect || (isAdmin.value ? "/admin" : "/peliculas"));
}
</script>

<template>
  <section class="login-page">
    <form class="login-card" @submit.prevent="login">
      <p class="eyebrow">Acceso</p>
      <h1>Iniciar sesion</h1>
      <label for="name">Nombre</label>
      <input id="name" v-model="name" type="text" placeholder="Ej: Juan" />
      <label for="dni">DNI</label>
      <input id="dni" v-model="dni" type="text" inputmode="numeric" placeholder="Ej: 42123456" />

      <label class="checkbox-row">
        <input v-model="isAdmin" type="checkbox" />
        <span>Soy administrador</span>
      </label>

      <p v-if="error" class="message error">{{ error }}</p>
      <button class="button" type="submit">Entrar</button>
    </form>
  </section>
</template>
