vue<script setup>
import { computed, ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { useCinemaStore } from "../stores/cinema";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const cinemaStore = useCinemaStore();

const asientosSeleccionados = ref([]);
const mensaje = ref("");

const pelicula = computed(() =>
  cinemaStore.movies.find((movie) => movie.id === route.params.movieId)
);

const funcionSeleccionada = computed(() => route.params.time);

const funcionExiste = computed(() =>
  (pelicula.value?.times || [pelicula.value?.time]).includes(funcionSeleccionada.value)
);

const asientosOcupados = computed(() => {
  if (!pelicula.value || !funcionExiste.value) return [];
  return cinemaStore.reservedSeatsByMovie(pelicula.value.id, funcionSeleccionada.value);
});

onMounted(() => {
  const pendingRaw = sessionStorage.getItem("pendingReserva");
  if (pendingRaw) {
    const pending = JSON.parse(pendingRaw);
    if (
      pending.movieId === route.params.movieId &&
      pending.time === route.params.time
    ) {
      asientosSeleccionados.value = pending.seats;
      sessionStorage.removeItem("pendingReserva");
    }
  }
});

function alternarAsiento(seat) {
  mensaje.value = "";
  if (asientosOcupados.value.includes(seat)) return;
  if (asientosSeleccionados.value.includes(seat)) {
    asientosSeleccionados.value = asientosSeleccionados.value.filter(s => s !== seat);
    return;
  }
  asientosSeleccionados.value.push(seat);
}

function reservar() {
  if (!authStore.isLoggedIn) {
    sessionStorage.setItem("pendingReserva", JSON.stringify({
      movieId: pelicula.value.id,
      time: funcionSeleccionada.value,
      seats: asientosSeleccionados.value
    }));
    router.push({ path: "/login", query: { redirect: route.fullPath } });
    return;
  }

  if (asientosSeleccionados.value.length === 0) {
    mensaje.value = "Selecciona al menos un asiento.";
    return;
  }

  cinemaStore.addReservation({
    movieId: pelicula.value.id,
    movieTitle: pelicula.value.title,
    time: funcionSeleccionada.value,
    seats: asientosSeleccionados.value,
    userName: authStore.user.name,
    userDni: authStore.user.dni
  });

  router.push("/reservas");
}
</script>

<template>
  <section class="page">
    <div v-if="!pelicula || !funcionExiste" class="empty-state">
      <h2>No encontramos esa funcion</h2>
      <router-link class="button" to="/peliculas">Volver a cartelera</router-link>
    </div>

    <template v-else>
      <div class="section-heading">
        <p class="eyebrow">Paso 3 de 3</p>
        <h1>Elegi tus asientos</h1>
      </div>

      <div class="booking-panel">
        <div class="booking-info">
          <p class="eyebrow">Funcion seleccionada</p>
          <h2>{{ pelicula.title }} - {{ funcionSeleccionada }}</h2>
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
          <router-link class="button ghost" :to="`/peliculas/${pelicula.id}/funciones`">
            Cambiar funcion
          </router-link>
          <button class="button" type="button" @click="reservar">Reservar asientos</button>
        </div>

        <p v-if="mensaje" class="message">{{ mensaje }}</p>
      </div>
    </template>
  </section>
</template>