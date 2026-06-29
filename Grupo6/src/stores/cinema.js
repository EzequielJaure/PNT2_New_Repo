import { defineStore } from "pinia";

// Datos base de sala: filas y butacas disponibles para cada funcion.
const rows = ["A", "B", "C", "D"];
const seats = rows.flatMap((row) =>
  Array.from({ length: 6 }, (_, index) => `${row}${index + 1}`)
);

const storedReservations = JSON.parse(
  localStorage.getItem("cine-reservations") || "[]"
);

// Precio fijo por asiento, lo usamos en metricas del admin
const PRECIO_ASIENTO = 3500;

// Store principal del cine: peliculas, reservas, metricas y operaciones de reserva.
export const useCinemaStore = defineStore("cinema", {
  state: () => ({
    seats,
    precioAsiento: PRECIO_ASIENTO,
    movies: [
      {
        id: "padrino",
        title: "El padrino",
        genre: "Drama",
        time: "18:30",
        times: ["16:00", "18:30", "21:00"],
        duration: 175,
        year: 1972,
        rating: 4.8,
        featured: true,
        poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        description: "Una historia de familia, poder y decisiones dificiles."
      },
      {
        id: "rey-leon",
        title: "El rey leon",
        genre: "Aventura",
        time: "20:00",
        times: ["15:30", "18:00", "20:00"],
        duration: 88,
        year: 1994,
        rating: 4.6,
        featured: true,
        poster: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
        description: "Un clasico familiar para disfrutar en pantalla grande."
      },
      {
        id: "hombres-negro",
        title: "Hombres de negro",
        genre: "Ciencia ficcion",
        time: "22:15",
        times: ["17:45", "20:15", "22:15"],
        duration: 98,
        year: 1997,
        rating: 4.1,
        featured: false,
        poster: "https://image.tmdb.org/t/p/w500/uLOmOF5IzWoyrgIF5MfUnh5pa1X.jpg",
        description: "Agentes secretos, aliens y humor en una funcion nocturna."
      },
      {
        id: "interestelar",
        title: "Interestelar",
        genre: "Ciencia ficcion",
        time: "21:30",
        times: ["16:30", "19:00", "21:30"],
        duration: 169,
        year: 2014,
        rating: 4.7,
        featured: true,
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "Un viaje a traves del espacio y el tiempo en busca de un nuevo hogar."
      },
      {
        id: "senor-anillos",
        title: "El senor de los anillos",
        genre: "Fantasia",
        time: "19:00",
        times: ["14:30", "18:00", "21:15"],
        duration: 178,
        year: 2001,
        rating: 4.9,
        featured: true,
        poster: "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
        description: "La comunidad emprende un viaje epico para destruir el anillo."
      },
      {
        id: "pulp-fiction",
        title: "Pulp fiction",
        genre: "Drama",
        time: "23:00",
        times: ["18:15", "21:00", "23:00"],
        duration: 154,
        year: 1994,
        rating: 4.5,
        featured: false,
        poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
        description: "Historias entrelazadas en el bajo mundo de Los Angeles."
      },
      {
        id: "matrix",
        title: "Matrix",
        genre: "Ciencia ficcion",
        time: "22:00",
        times: ["17:00", "19:30", "22:00"],
        duration: 136,
        year: 1999,
        rating: 4.6,
        featured: true,
        poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        description: "La realidad no es lo que parece. Pildora roja o azul?"
      },
      {
        id: "volver-futuro",
        title: "Volver al futuro",
        genre: "Aventura",
        time: "18:00",
        times: ["16:00", "18:00", "20:30"],
        duration: 116,
        year: 1985,
        rating: 4.5,
        featured: false,
        poster: "https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg",
        description: "Un adolescente viaja en el tiempo en un DeLorean modificado."
      },
      {
        id: "toy-story",
        title: "Toy story",
        genre: "Animacion",
        time: "16:30",
        times: ["14:00", "16:30", "19:00"],
        duration: 81,
        year: 1995,
        rating: 4.4,
        featured: false,
        poster: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
        description: "Los juguetes cobran vida cuando no hay nadie mirando."
      },
      {
        id: "forrest-gump",
        title: "Forrest gump",
        genre: "Drama",
        time: "20:30",
        times: ["17:30", "20:30", "22:45"],
        duration: 142,
        year: 1994,
        rating: 4.6,
        featured: false,
        poster: "https://image.tmdb.org/t/p/w500/h5J4W4veyxMXDMjeNxZI46TsHOb.jpg",
        description: "Una vida extraordinaria contada con humor y emocion."
      }
    ],
    reservations: storedReservations.length > 0 ? storedReservations : [
  { id: 1, movieId: "padrino", movieTitle: "El padrino", time: "18:30", seats: ["A1", "A2", "A3"], userName: "Carlos", userDni: "12345678" },
  { id: 2, movieId: "padrino", movieTitle: "El padrino", time: "21:00", seats: ["B1", "B2"], userName: "Maria", userDni: "23456789" },
  { id: 3, movieId: "interestelar", movieTitle: "Interestelar", time: "21:30", seats: ["C1", "C2", "C3", "C4"], userName: "Lucas", userDni: "34567890" },
  { id: 4, movieId: "matrix", movieTitle: "Matrix", time: "22:00", seats: ["A4", "A5"], userName: "Sofia", userDni: "45678901" },
  { id: 5, movieId: "senor-anillos", movieTitle: "El senor de los anillos", time: "18:00", seats: ["D1", "D2", "D3"], userName: "Pedro", userDni: "56789012" },
  { id: 6, movieId: "senor-anillos", movieTitle: "El senor de los anillos", time: "21:15", seats: ["B3", "B4", "B5", "B6"], userName: "Ana", userDni: "67890123" },
  { id: 7, movieId: "pulp-fiction", movieTitle: "Pulp fiction", time: "21:00", seats: ["A1", "A2"], userName: "Diego", userDni: "78901234" },
  { id: 8, movieId: "toy-story", movieTitle: "Toy story", time: "16:30", seats: ["C1"], userName: "Laura", userDni: "89012345" }
]
  }),
  getters: {
    // Devuelve las peliculas marcadas para aparecer como destacadas.
    featuredMovies: (state) => state.movies.filter((movie) => movie.featured),

    // Indica cuantos asientos tiene una sala por funcion.
    totalAsientosPorFuncion: (state) => state.seats.length,

    // Cuenta todas las funciones disponibles sumando los horarios de cada pelicula.
    totalFunciones: (state) =>
      state.movies.reduce((acc, movie) => acc + (movie.times?.length || 1), 0),

    // Suma todos los asientos vendidos en todas las reservas.
    totalAsientosVendidos: (state) =>
      state.reservations.reduce((acc, r) => acc + r.seats.length, 0),

    // Calcula la recaudacion total multiplicando asientos vendidos por precio.
    recaudacionTotal(state) {
      return this.totalAsientosVendidos * state.precioAsiento;
    },

    // Agrupa reservas por pelicula para obtener cantidad de reservas y asientos vendidos.
    reservasPorPelicula: (state) => {
      const conteo = {};
      state.reservations.forEach((r) => {
        if (!conteo[r.movieId]) {
          conteo[r.movieId] = { movieId: r.movieId, title: r.movieTitle, reservas: 0, asientos: 0 };
        }
        conteo[r.movieId].reservas += 1;
        conteo[r.movieId].asientos += r.seats.length;
      });
      return Object.values(conteo);
    },

    // Devuelve la pelicula con mas asientos reservados o null si no hay reservas.
    peliculaMasReservada() {
      const ranking = this.reservasPorPelicula;
      if (ranking.length === 0) return null;
      return ranking.reduce((max, item) => (item.asientos > max.asientos ? item : max));
    }
  },
  actions: {
    // Devuelve los asientos ocupados para una pelicula y, opcionalmente, una funcion.
    reservedSeatsByMovie(movieId, time = null) {
      return this.reservations
        .filter(
          (reservation) =>
            reservation.movieId === movieId &&
            (!time || reservation.time === time)
        )
        .flatMap((reservation) => reservation.seats);
    },

    // Agrega una reserva nueva, le asigna id/fecha y persiste los cambios.
    addReservation(reservation) {
      this.reservations.push({
        ...reservation,
        id: Date.now(),
        createdAt: new Date().toISOString()
      });
      this.saveReservations();
    },

    // Elimina una reserva por id y actualiza el almacenamiento local.
    cancelReservation(id) {
      this.reservations = this.reservations.filter(
        (reservation) => reservation.id !== id
      );
      this.saveReservations();
    },

    // Guarda el listado completo de reservas en localStorage.
    saveReservations() {
      localStorage.setItem("cine-reservations", JSON.stringify(this.reservations));
    },

    // Calcula el porcentaje de ocupacion para una pelicula y funcion.
    ocupacionPorPelicula(movieId, time = null) {
      const ocupados = this.reservedSeatsByMovie(movieId, time).length;
      return Math.round((ocupados / this.totalAsientosPorFuncion) * 100);
    },

    // Busca peliculas por titulo o genero segun el texto ingresado.
    buscarPeliculas(query) {
      const q = (query || "").trim().toLowerCase();
      if (!q) return this.movies;
      return this.movies.filter(
        (movie) =>
          movie.title.toLowerCase().includes(q) ||
          movie.genre.toLowerCase().includes(q)
      );
    }
  }
});
