<script setup>
// Vista de paso 3: muestra los asientos de una funcion y confirma la reserva.
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { useCinemaStore } from "../stores/cinema";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const cinemaStore = useCinemaStore();

const asientosSeleccionados = ref([]);
const mensaje = ref("");

// Busca la pelicula que corresponde al id recibido en la URL.
const pelicula = computed(() =>
  cinemaStore.movies.find((movie) => movie.id === route.params.movieId)
);

// Lee desde la URL el horario de la funcion seleccionada.
const funcionSeleccionada = computed(() => route.params.time);

// Valida que el horario de la URL exista para la pelicula elegida.
const funcionExiste = computed(() =>
  (pelicula.value?.times || [pelicula.value?.time]).includes(funcionSeleccionada.value)
);

// Obtiene los asientos ya reservados para esta pelicula y este horario.
const asientosOcupados = computed(() => {
  if (!pelicula.value || !funcionExiste.value) {
    return [];
  }

  return cinemaStore.reservedSeatsByMovie(pelicula.value.id, funcionSeleccionada.value);
});

// Agrega o quita un asiento de la seleccion actual, evitando los ocupados.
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

// Confirma la reserva si el usuario esta logueado y eligio al menos un asiento.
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
          <router-link
            v-if="!authStore.isLoggedIn"
            class="button ghost"
            :to="{ path: '/login', query: { redirect: route.fullPath } }"
          >
            Iniciar sesion
          </router-link>
          <router-link
            class="button ghost"
            :to="`/peliculas/${pelicula.id}/funciones`"
          >
            Cambiar funcion
          </router-link>
          <button class="button" type="button" @click="reservar">Reservar asientos</button>
        </div>

        <p v-if="mensaje" class="message">{{ mensaje }}</p>
      </div>
    </template>
  </section>
</template>
