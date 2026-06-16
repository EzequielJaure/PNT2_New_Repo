<script setup>
// Vista inicial: presenta el cine y accesos rapidos a las peliculas destacadas.
import { computed } from "vue";
import { useCinemaStore } from "../stores/cinema";
import PeliculaCard from "../components/PeliculaCard.vue";

const cinemaStore = useCinemaStore();

// Obtiene las peliculas destacadas que se muestran en la portada.
const peliculasDeLaSemana = computed(() => cinemaStore.featuredMovies);
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow">Reservas online</p>
      <h1>Ya sabes que pelicula vas a ver hoy?</h1>
      <p>
        Elegi una pelicula, selecciona tus asientos y guarda la reserva con tu usuario.
      </p>
      <router-link class="button" to="/peliculas">Ver peliculas</router-link>
    </div>
  </section>

  <section class="home-featured">
    <div class="section-heading">
      <p class="eyebrow">Destacadas</p>
      <h2>Peliculas de la semana</h2>
    </div>

    <div class="movies-grid">
      <PeliculaCard
        v-for="movie in peliculasDeLaSemana"
        :key="movie.id"
        :pelicula="movie"
        variant="compact"
      >
        <template #actions>
          <router-link class="button" :to="`/peliculas/${movie.id}/funciones`">
            Reservar
          </router-link>
        </template>
      </PeliculaCard>
    </div>
  </section>
</template>
