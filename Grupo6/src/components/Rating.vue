<script setup>
// Componente visual de calificacion: convierte un numero en estrellas.
import { computed } from "vue";

const props = defineProps({
  value: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 5
  },
  size: {
    type: String,
    default: "normal" // 'small' | 'normal' | 'large'
  },
  showNumber: {
    type: Boolean,
    default: true
  }
});

// Convierte el valor numerico del rating en estrellas completas, medias o vacias.
const estrellas = computed(() => {
  const result = [];
  for (let i = 1; i <= props.max; i++) {
    if (props.value >= i) {
      result.push("full");
    } else if (props.value >= i - 0.5) {
      result.push("half");
    } else {
      result.push("empty");
    }
  }
  return result;
});
</script>

<template>
  <div class="rating" :class="`rating-${size}`">
    <span class="stars" aria-hidden="true">
      <span v-for="(estrella, idx) in estrellas" :key="idx" class="star" :class="estrella">
        <template v-if="estrella === 'full'">&#9733;</template>
        <template v-else-if="estrella === 'half'">&#9733;</template>
        <template v-else>&#9734;</template>
      </span>
    </span>
    <span v-if="showNumber" class="rating-number">{{ value.toFixed(1) }}</span>
  </div>
</template>
