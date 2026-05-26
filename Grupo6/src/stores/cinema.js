import { defineStore } from "pinia";

const rows = ["A", "B", "C", "D"];
const seats = rows.flatMap((row) =>
  Array.from({ length: 6 }, (_, index) => `${row}${index + 1}`)
);

const storedReservations = JSON.parse(
  localStorage.getItem("cine-reservations") || "[]"
);

export const useCinemaStore = defineStore("cinema", {
  state: () => ({
    seats,
    movies: [
      {
        id: "padrino",
        title: "El padrino",
        genre: "Drama",
        time: "18:30",
        description: "Una historia de familia, poder y decisiones dificiles."
      },
      {
        id: "rey-leon",
        title: "El rey leon",
        genre: "Aventura",
        time: "20:00",
        description: "Un clasico familiar para disfrutar en pantalla grande."
      },
      {
        id: "hombres-negro",
        title: "Hombres de negro",
        genre: "Ciencia ficcion",
        time: "22:15",
        description: "Agentes secretos, aliens y humor en una funcion nocturna."
      }
    ],
    reservations: storedReservations
  }),
  actions: {
    reservedSeatsByMovie(movieId) {
      return this.reservations
        .filter((reservation) => reservation.movieId === movieId)
        .flatMap((reservation) => reservation.seats);
    },
    addReservation(reservation) {
      this.reservations.push({
        ...reservation,
        id: Date.now()
      });
      this.saveReservations();
    }, 
    cancelReservation(id) {
      this.reservations = this.reservations.filter(
        (reservation) => reservation.id !== id
      );
      this.saveReservations();
    },
    saveReservations() {
      localStorage.setItem("cine-reservations", JSON.stringify(this.reservations));
    }
  }
});
