<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const authStore = useAuthStore();
const name = ref(authStore.user?.name || "");
const dni = ref(authStore.user?.dni || "");
const error = ref("");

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
    dni: dni.value
  });
  router.push("/peliculas");
}
</script>

<template>
  <section class="login-page">
    <form class="login-card" @submit.prevent="login">
      <p class="eyebrow">Acceso</p>
      <h1>Iniciar sesion</h1>
      <label for="name">Nombre</label>
      <input id="name" v-model="name" type="text" placeholder="Ej: Sofia" />
      <label for="dni">DNI</label>
      <input id="dni" v-model="dni" type="text" inputmode="numeric" placeholder="Ej: 40123456" />
      <p v-if="error" class="message error">{{ error }}</p>
      <button class="button" type="submit">Entrar</button>
    </form>
  </section>
</template>
