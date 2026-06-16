<script setup>
// Vista de cartelera: muestra peliculas destacadas y todas las peliculas para iniciar una reserva.
import { computed, ref } from "vue";
import { useCinemaStore } from "../stores/cinema";
import PeliculaCard from "../components/PeliculaCard.vue";
import Buscador from "../components/Buscador.vue";

const cinemaStore = useCinemaStore();

const busqueda = ref("");

// Obtiene las peliculas marcadas como destacadas para la primera seccion.
const peliculasDeLaSemana = computed(() => cinemaStore.featuredMovies);

// Filtra la cartelera completa segun el texto ingresado en el buscador.
const peliculasFiltradas = computed(() => cinemaStore.buscarPeliculas(busqueda.value));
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
      >
        <template #actions>
          <router-link class="button" :to="`/peliculas/${movie.id}/funciones`">
            Elegir funcion
          </router-link>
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
      >
        <template #actions>
          <router-link class="button" :to="`/peliculas/${movie.id}/funciones`">
            Elegir funcion
          </router-link>
        </template>
      </PeliculaCard>
    </div>
  </section>
</template>
