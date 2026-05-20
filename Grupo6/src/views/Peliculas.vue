<script setup>
import { computed, ref } from "vue";
import { useAuthStore } from "../stores/auth";
import { useCinemaStore } from "../stores/cinema";

const authStore = useAuthStore();
const cinemaStore = useCinemaStore();

const peliculaSeleccionada = ref(cinemaStore.movies[0].id);
const asientosSeleccionados = ref([]);
const mensaje = ref("");

const peliculaActual = computed(() =>
  cinemaStore.movies.find((movie) => movie.id === peliculaSeleccionada.value)
);

const asientosOcupados = computed(() =>
  cinemaStore.reservedSeatsByMovie(peliculaSeleccionada.value)
);

function cambiarPelicula(movieId) {
  peliculaSeleccionada.value = movieId;
  asientosSeleccionados.value = [];
  mensaje.value = "";
}

function alternarAsiento(seat) {
  mensaje.value = "";

  if (asientosOcupados.value.includes(seat)) {
    return;
  }

  if (asientosSeleccionados.value.includes(seat)) {
    asientosSeleccionados.value = asientosSeleccionados.value.filter(
      (selectedSeat) => selectedSeat !== seat
    );
    return;
  }

  asientosSeleccionados.value.push(seat);
}

function reservar() {
  if (!authStore.isLoggedIn) {
    mensaje.value = "Tenes que iniciar sesion para reservar.";
    return;
  }

  if (asientosSeleccionados.value.length === 0) {
    mensaje.value = "Selecciona al menos un asiento.";
    return;
  }

  cinemaStore.addReservation({
    movieId: peliculaActual.value.id,
    movieTitle: peliculaActual.value.title,
    time: peliculaActual.value.time,
    seats: asientosSeleccionados.value,
    userName: authStore.user.name,
    userDni: authStore.user.dni
  });

  mensaje.value = "Reserva confirmada.";
  asientosSeleccionados.value = [];
}
</script>

<template>
  <section class="page">
    <div class="section-heading">
      <p class="eyebrow">Cartelera</p>
      <h1>Peliculas en cartelera</h1>
    </div>

    <div class="movies-grid">
      <article
        v-for="movie in cinemaStore.movies"
        :key="movie.id"
        class="movie-card"
        :class="{ active: peliculaSeleccionada === movie.id }"
      >
        <div>
          <h2>{{ movie.title }}</h2>
          <p>{{ movie.description }}</p>
          <p class="movie-meta">{{ movie.genre }} | {{ movie.time }}</p>
        </div>
        <button class="button" type="button" @click="cambiarPelicula(movie.id)">
          Elegir funcion
        </button>
      </article>
    </div>

    <div class="booking-panel">
      <div class="booking-info">
        <p class="eyebrow">Funcion seleccionada</p>
        <h2>{{ peliculaActual.title }} - {{ peliculaActual.time }}</h2>
        <p>
          Asientos elegidos:
          <strong>{{ asientosSeleccionados.length ? asientosSeleccionados.join(", ") : "ninguno" }}</strong>
        </p>
      </div>

      <div class="screen">Pantalla</div>

      <div class="seats-grid" aria-label="Asientos disponibles">
        <button
          v-for="seat in cinemaStore.seats"
          :key="seat"
          class="seat"
          :class="{
            occupied: asientosOcupados.includes(seat),
            selected: asientosSeleccionados.includes(seat)
          }"
          type="button"
          :disabled="asientosOcupados.includes(seat)"
          @click="alternarAsiento(seat)"
        >
          {{ seat }}
        </button>
      </div>

      <div class="legend">
        <span><i class="seat sample"></i> Disponible</span>
        <span><i class="seat sample selected"></i> Seleccionado</span>
        <span><i class="seat sample occupied"></i> Ocupado</span>
      </div>

      <div class="actions">
        <router-link v-if="!authStore.isLoggedIn" class="button ghost" to="/login">
          Iniciar sesion
        </router-link>
        <button class="button" type="button" @click="reservar">Reservar asientos</button>
        <router-link class="button ghost" to="/reservas">Ver reservas</router-link>
      </div>

      <p v-if="mensaje" class="message">{{ mensaje }}</p>
    </div>
  </section>
</template>
