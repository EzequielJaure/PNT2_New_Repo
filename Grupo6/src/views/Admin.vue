<script setup>
// Vista administrativa: resume metricas, ocupacion y ultimas reservas del cine.
import { computed } from "vue";
import { useCinemaStore } from "../stores/cinema";

// Importamos el componente de barras de vue-chartjs y los modulos necesarios de chart.js
import { Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

// Registramos los modulos de Chart.js que vamos a usar
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const cinemaStore = useCinemaStore();

// Cuenta la cantidad total de reservas registradas.
const totalReservas = computed(() => cinemaStore.reservations.length);

// Calcula la cantidad total de asientos vendidos entre todas las reservas.
const totalAsientos = computed(() => cinemaStore.totalAsientosVendidos);

// Calcula el dinero recaudado usando el precio por asiento del store.
const recaudacion = computed(() => cinemaStore.recaudacionTotal);

// Cuenta cuantas peliculas hay cargadas en cartelera.
const totalPeliculas = computed(() => cinemaStore.movies.length);

// Ocupacion global promedio: asientos vendidos / (funciones * asientos por funcion)
const ocupacionGlobal = computed(() => {
  const total = cinemaStore.totalAsientosPorFuncion * cinemaStore.totalFunciones;
  if (total === 0) return 0;
  return Math.round((totalAsientos.value / total) * 100);
});

// Ranking de peliculas ordenado por asientos vendidos
const ranking = computed(() => {
  const conReservas = cinemaStore.reservasPorPelicula;
  const conReservasIds = new Set(conReservas.map((r) => r.movieId));
  const sinReservas = cinemaStore.movies
    .filter((m) => !conReservasIds.has(m.id))
    .map((m) => ({ movieId: m.id, title: m.title, reservas: 0, asientos: 0 }));

  return [...conReservas, ...sinReservas].sort((a, b) => b.asientos - a.asientos);
});

// Arma los datos del grafico de barras a partir del ranking de peliculas.
// labels son los titulos y data son los asientos vendidos por cada una.
const chartData = computed(() => ({
  labels: ranking.value.map((r) => r.title),
  datasets: [
    {
      label: "Asientos vendidos",
      data: ranking.value.map((r) => r.asientos),
      backgroundColor: "#e63946"
    }
  ]
}));

// Opciones de visualizacion del grafico: sin leyenda y eje Y desde cero.
const chartOptions = {
  responsive: true,
  plugins: {
    legend: { display: false },
    title: { display: false }
  },
  scales: {
    y: { beginAtZero: true, ticks: { precision: 0 } }
  }
};

// Toma las ultimas cinco reservas para mostrarlas en la tabla del panel.
const ultimasReservas = computed(() =>
  [...cinemaStore.reservations]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5)
);

// Convierte una fecha o timestamp al formato local de Argentina.
function formatearFecha(timestamp) {
  return new Date(timestamp).toLocaleString("es-AR");
}

// Convierte un monto numerico a formato de pesos argentinos.
function formatearPlata(monto) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(monto);
}
</script>

<template>
  <section class="page admin-page">
    <div class="section-heading">
      <p class="eyebrow">Panel administrativo</p>
      <h1>Metricas del cine</h1>
    </div>

    <!-- KPIs -->
    <div class="kpis-grid">
      <div class="kpi-card">
        <p class="kpi-label">Reservas totales</p>
        <p class="kpi-value">{{ totalReservas }}</p>
      </div>
      <div class="kpi-card">
        <p class="kpi-label">Asientos vendidos</p>
        <p class="kpi-value">{{ totalAsientos }}</p>
      </div>
      <div class="kpi-card">
        <p class="kpi-label">Recaudacion</p>
        <p class="kpi-value">{{ formatearPlata(recaudacion) }}</p>
      </div>
      <div class="kpi-card">
        <p class="kpi-label">Ocupacion global</p>
        <p class="kpi-value">{{ ocupacionGlobal }}%</p>
      </div>
      <div class="kpi-card">
        <p class="kpi-label">Peliculas en cartelera</p>
        <p class="kpi-value">{{ totalPeliculas }}</p>
      </div>
      <div class="kpi-card">
        <p class="kpi-label">Precio por asiento</p>
        <p class="kpi-value">{{ formatearPlata(cinemaStore.precioAsiento) }}</p>
      </div>
    </div>

    <!-- Ranking de peliculas con grafico de barras de Chart.js -->
    <div class="admin-panel">
      <h2>Ranking de peliculas por asientos vendidos</h2>

      <div v-if="ranking.every((r) => r.asientos === 0)" class="empty-state inline">
        <p>Todavia no hay reservas para mostrar.</p>
      </div>

      <!-- Reemplazamos las barras manuales por un grafico real de Chart.js -->
      <Bar v-else :data="chartData" :options="chartOptions" />
    </div>

    <!-- Ocupacion por pelicula -->
    <div class="admin-panel">
      <h2>Ocupacion por funcion</h2>
      <table class="admin-table">
        <thead>
          <tr>
            <th>Pelicula</th>
            <th>Funcion</th>
            <th>Ocupacion</th>
            <th>Asientos</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="movie in cinemaStore.movies" :key="movie.id">
            <tr v-for="time in movie.times" :key="`${movie.id}-${time}`">
              <td>{{ movie.title }}</td>
              <td>{{ time }}</td>
              <td>
                <div class="mini-bar-wrapper">
                  <div
                    class="mini-bar"
                    :style="{ width: `${cinemaStore.ocupacionPorPelicula(movie.id, time)}%` }"
                  ></div>
                </div>
                {{ cinemaStore.ocupacionPorPelicula(movie.id, time) }}%
              </td>
              <td>
                {{ cinemaStore.reservedSeatsByMovie(movie.id, time).length }} /
                {{ cinemaStore.totalAsientosPorFuncion }}
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <!-- Ultimas reservas -->
    <div class="admin-panel">
      <h2>Ultimas reservas</h2>
      <div v-if="ultimasReservas.length === 0" class="empty-state inline">
        <p>Todavia no hay reservas registradas.</p>
      </div>
      <table v-else class="admin-table">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>DNI</th>
            <th>Pelicula</th>
            <th>Asientos</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="reserva in ultimasReservas" :key="reserva.id">
            <td>{{ reserva.userName }}</td>
            <td>{{ reserva.userDni }}</td>
            <td>{{ reserva.movieTitle }} ({{ reserva.time }})</td>
            <td>{{ reserva.seats.join(", ") }}</td>
            <td>{{ formatearFecha(reserva.id) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>