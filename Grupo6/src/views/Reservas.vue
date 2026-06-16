<script setup>
// Vista de reservas: lista y permite cancelar las entradas del usuario logueado.
import { computed } from "vue";
import { useAuthStore } from "../stores/auth";
import { useCinemaStore } from "../stores/cinema";

const authStore = useAuthStore();
const cinemaStore = useCinemaStore();

// Filtra las reservas para mostrar solo las que pertenecen al usuario logueado.
const reservasDelUsuario = computed(() => {
  if (!authStore.isLoggedIn) {
    return [];
  }

  return cinemaStore.reservations.filter((reservation) => {
    if (reservation.userDni) {
      return reservation.userDni === authStore.user.dni;
    }

    return reservation.userName === authStore.user.name;
  });
});

// Busca el poster de una pelicula para mostrarlo dentro de la tarjeta de reserva.
function getPoster(movieId) {
  return cinemaStore.movies.find((m) => m.id === movieId)?.poster;
}
</script>

<template>
  <section class="page">
    <div class="section-heading">
      <p class="eyebrow">Mis entradas</p>
      <h1>Reservas</h1>
    </div>

    <div v-if="!authStore.isLoggedIn" class="empty-state">
      <h2>Inicia sesion para ver tus reservas</h2>
      <router-link class="button" to="/login">Ir a login</router-link>
    </div>

    <div v-else-if="reservasDelUsuario.length === 0" class="empty-state">
      <h2>Todavia no tenes reservas</h2>
      <router-link class="button" to="/peliculas">Reservar ahora</router-link>
    </div>

    <div v-else class="reservations-list">
      <article
        v-for="reservation in reservasDelUsuario"
        :key="reservation.id"
        class="reservation-card"
      >
        <img
          v-if="getPoster(reservation.movieId)"
          :src="getPoster(reservation.movieId)"
          :alt="reservation.movieTitle"
          class="reservation-poster"
        />
        <div class="reservation-body">
          <h2>{{ reservation.movieTitle }}</h2>
          <p>Funcion: {{ reservation.time }}</p>
          <p>Asientos: {{ reservation.seats.join(", ") }}</p>
          <p>DNI: {{ reservation.userDni || authStore.user.dni }}</p>
          <small>Reserva #{{ reservation.id }}</small>
        </div>
        <button
          class="button danger"
          type="button"
          @click="cinemaStore.cancelReservation(reservation.id)"
        >
          Cancelar
        </button>
      </article>
    </div>
  </section>
</template>
