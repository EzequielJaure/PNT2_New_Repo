<script setup>
// Componente raiz: arma el layout general, navegacion y estado de sesion.
import { useAuthStore } from "./stores/auth";

const authStore = useAuthStore();

// Cierra la sesion actual y limpia los datos del usuario desde el store.
function cerrarSesion() {
  authStore.logout();
}
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <router-link class="brand" to="/">Cine ORT</router-link>

      <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/peliculas">Peliculas</router-link>
        <router-link to="/reservas">Reservas</router-link>
        <router-link v-if="authStore.isAdmin" to="/admin">Admin</router-link>
      </nav>

      <div class="session">
        <span v-if="authStore.isLoggedIn">
          Hola, {{ authStore.user.name }}
          <span v-if="authStore.isAdmin" class="admin-badge">ADMIN</span>
          | DNI {{ authStore.user.dni }}
        </span>
        <router-link v-if="!authStore.isLoggedIn" class="button small" to="/login">
          Login
        </router-link>
        <button v-else class="button small ghost" type="button" @click="cerrarSesion">
          Logout
        </button>
      </div>
    </header>

    <main>
      <router-view />
    </main>
  </div>
</template>
