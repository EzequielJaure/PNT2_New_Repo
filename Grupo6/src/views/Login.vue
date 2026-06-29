<script setup>
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

// Campos del formulario
const name = ref(authStore.user?.name || "");
const dni = ref(authStore.user?.dni || "");
const isAdmin = ref(authStore.user?.isAdmin || false);
const error = ref("");

function login() {
  if (!name.value.trim()) {
    error.value = "Ingresa tu nombre.";
    return;
  }

  if (!/^\d{7,8}$/.test(dni.value.trim())) {
    error.value = "Ingresa un DNI válido de 7 u 8 números.";
    return;
  }

  authStore.login({
    name: name.value,
    dni: dni.value,
    isAdmin: isAdmin.value
  });

  //Si hay una reserva pendiente, vuelve a esta pantalla
  const pendingRaw = sessionStorage.getItem("pendingReserva");
  if (pendingRaw) {
    const pending = JSON.parse(pendingRaw);
    // No borramos el pending todavía — lo lee Asientos.vue al montar
    router.push(`/peliculas/${pending.movieId}/funciones/${pending.time}/asientos`);
    return;
  }

  const redirect = route.query.redirect;
  const destination = redirect || (isAdmin.value ? "/admin" : "/peliculas");
  router.push(destination);
}
</script>

<template>
  <section class="login-page">
    <form class="login-card" @submit.prevent="login">
      <p class="eyebrow">Acceso</p>
      <h1>Iniciar sesión</h1>
      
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