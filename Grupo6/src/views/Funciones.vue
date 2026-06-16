<script setup>
// Vista de paso 2: recibe una pelicula por URL y permite elegir una funcion.
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCinemaStore } from "../stores/cinema";
import PeliculaCard from "../components/PeliculaCard.vue";

const route = useRoute();
const router = useRouter();
const cinemaStore = useCinemaStore();

// Busca la pelicula que se esta reservando usando el parametro de la URL.
const pelicula = computed(() =>
  cinemaStore.movies.find((movie) => movie.id === route.params.movieId)
);

// Lista los horarios disponibles de la pelicula seleccionada.
const funcionesDisponibles = computed(() => pelicula.value?.times || [pelicula.value?.time]);

// Avanza al paso de asientos manteniendo la pelicula y funcion elegidas en la URL.
function elegirFuncion(time) {
  router.push(`/peliculas/${pelicula.value.id}/funciones/${time}/asientos`);
}
</script>

<template>
  <section class="page">
    <div v-if="!pelicula" class="empty-state">
      <h2>No encontramos esa pelicula</h2>
      <router-link class="button" to="/peliculas">Volver a cartelera</router-link>
    </div>

    <template v-else>
      <div class="section-heading">
        <p class="eyebrow">Paso 2 de 3</p>
        <h1>Elegi la funcion</h1>
      </div>

      <div class="step-layout">
        <PeliculaCard :pelicula="pelicula" variant="compact" />

        <div class="booking-panel">
          <div class="booking-info">
            <p class="eyebrow">Horarios disponibles</p>
            <h2>{{ pelicula.title }}</h2>
            <p>Selecciona el horario para continuar con la eleccion de asientos.</p>
          </div>

          <div class="function-selector" aria-label="Horarios disponibles">
            <button
              v-for="time in funcionesDisponibles"
              :key="time"
              class="function-option"
              type="button"
              @click="elegirFuncion(time)"
            >
              {{ time }}
            </button>
          </div>

          <div class="actions">
            <router-link class="button ghost" to="/peliculas">Cambiar pelicula</router-link>
          </div>
        </div>
      </div>
    </template>
  </section>
</template>
