<script setup>
// Buscador controlado con v-model para filtrar listados desde una vista padre.
defineProps({
  modelValue: {
    type: String,
    default: ""
  },
  placeholder: {
    type: String,
    default: "Buscar..."
  }
});

defineEmits(["update:modelValue"]);
</script>

<template>
  <div class="buscador">
    <span class="buscador-icon" aria-hidden="true">&#128269;</span>
    <input
      :value="modelValue"
      type="text"
      :placeholder="placeholder"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <button
      v-if="modelValue"
      class="buscador-clear"
      type="button"
      aria-label="Limpiar busqueda"
      @click="$emit('update:modelValue', '')"
    >
      &times;
    </button>
  </div>
</template>
