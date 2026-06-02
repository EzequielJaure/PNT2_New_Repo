<script setup>
import { computed, ref } from "vue";
import { useAuthStore } from "../stores/auth";
import { useCinemaStore } from "../stores/cinema";
import PeliculaCard from "../components/PeliculaCard.vue";
import Buscador from "../components/Buscador.vue";

const authStore = useAuthStore();
const cinemaStore = useCinemaStore();

const peliculaSeleccionada = ref(cinemaStore.movies[0].id);
const funcionSeleccionada = ref(
  cinemaStore.movies[0].times?.[0] || cinemaStore.movies[0].time
);
const asientosSeleccionados = ref([]);
const mensaje = ref("");
const busqueda = ref("");

const peliculaActual = computed(() =>
  cinemaStore.movies.find((movie) => movie.id === peliculaSeleccionada.value)
);

const asientosOcupados = computed(() =>
  cinemaStore.reservedSeatsByMovie(
    peliculaSeleccionada.value,
    funcionSeleccionada.value
  )
);

const peliculasDeLaSemana = computed(() => cinemaStore.featuredMovies);

const peliculasFiltradas = computed(() => cinemaStore.buscarPeliculas(busqueda.value));

function cambiarPelicula(movieId) {
  peliculaSeleccionada.value = movieId;
  funcionSeleccionada.value =
    peliculaActual.value.times?.[0] || peliculaActual.value.time;
  asientosSeleccionados.value = [];
  mensaje.value = "";
  // scroll al panel de reserva
  setTimeout(() => {
    document.querySelector(".booking-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 50);
}

function cambiarFuncion(time) {
  funcionSeleccionada.value = time;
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
    time: funcionSeleccionada.value,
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
    <!-- Peliculas de la semana -->
    <div v-if="peliculasDeLaSemana.length" class="section-heading">
      <p class="eyebrow">Destacadas</p>
      <h1>Peliculas de la semana</h1>
    </div>

    <div v-if="peliculasDeLaSemana.length" class="movies-grid">
      <PeliculaCard
        v-for="movie in peliculasDeLaSemana"
        :key="`feat-${movie.id}`"
        :pelicula="movie"
        :active="peliculaSeleccionada === movie.id"
      >
        <template #actions>
          <button class="button" type="button" @click="cambiarPelicula(movie.id)">
            Elegir funcion
          </button>
        </template>
      </PeliculaCard>
    </div>

    <!-- Cartelera + buscador -->
    <div class="section-heading cartelera-heading">
      <div>
        <p class="eyebrow">Cartelera</p>
        <h1>Todas las peliculas</h1>
      </div>
      <Buscador v-model="busqueda" placeholder="Buscar por titulo o genero..." />
    </div>

    <div v-if="peliculasFiltradas.length === 0" class="empty-state">
      <h2>No encontramos resultados para "{{ busqueda }}"</h2>
      <p>Probá con otro titulo o genero.</p>
    </div>

    <div v-else class="movies-grid">
      <PeliculaCard
        v-for="movie in peliculasFiltradas"
        :key="movie.id"
        :pelicula="movie"
        :active="peliculaSeleccionada === movie.id"
      >
        <template #actions>
          <button class="button" type="button" @click="cambiarPelicula(movie.id)">
            Elegir funcion
          </button>
        </template>
      </PeliculaCard>
    </div>

    <!-- Panel de reserva -->
    <div class="booking-panel">
      <div class="booking-info">
        <p class="eyebrow">Funcion seleccionada</p>
        <h2>{{ peliculaActual.title }} - {{ funcionSeleccionada }}</h2>
        <div class="function-selector" aria-label="Horarios disponibles">
          <button
            v-for="time in peliculaActual.times"
            :key="time"
            class="function-option"
            :class="{ active: funcionSeleccionada === time }"
            type="button"
            @click="cambiarFuncion(time)"
          >
            {{ time }}
          </button>
        </div>
        <p>
          Asientos elegidos:
          <strong>
            {{ asientosSeleccionados.length ? asientosSeleccionados.join(", ") : "ninguno" }}
          </strong>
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
