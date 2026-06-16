<script setup>
// Card reutilizable para mostrar datos de una pelicula y acciones por slot.
import Rating from "./Rating.vue";

defineProps({
  pelicula: {
    type: Object,
    required: true
  },
  active: {
    type: Boolean,
    default: false
  },
  // 'normal' = card completa con descripcion y CTA en slot
  // 'compact' = card chica solo con info principal
  variant: {
    type: String,
    default: "normal"
  }
});
</script>

<template>
  <article class="pelicula-card" :class="[`variant-${variant}`, { active }]">
    <div class="poster-wrapper">
      <img
        :src="pelicula.poster"
        :alt="`Poster de ${pelicula.title}`"
        class="poster"
        loading="lazy"
        @error="$event.target.classList.add('poster-error')"
      />
      <span v-if="pelicula.featured" class="badge-featured">Semana</span>
    </div>

    <div class="pelicula-info">
      <h3>{{ pelicula.title }}</h3>

      <Rating :value="pelicula.rating" :size="variant === 'compact' ? 'small' : 'normal'" />

      <p v-if="variant === 'normal'" class="pelicula-desc">{{ pelicula.description }}</p>

      <p class="pelicula-meta">
        {{ pelicula.genre }} | {{ (pelicula.times || [pelicula.time]).join(", ") }}
        <span v-if="pelicula.duration"> | {{ pelicula.duration }} min</span>
      </p>

      <div v-if="$slots.actions" class="pelicula-actions">
        <slot name="actions" />
      </div>
    </div>
  </article>
</template>
