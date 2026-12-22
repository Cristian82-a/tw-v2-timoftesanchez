<script setup>
// Tarjeta que muestra el resumen de una receta del catálogo.
import { fondoCategoria, colorDificultad } from '../utils/estilos.js'

defineProps({
  receta: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article
    class="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
  >
    <!-- "Imagen" de la receta: emoji grande sobre degradado de su categoría -->
    <div
      class="flex h-36 items-center justify-center bg-linear-to-br text-6xl"
      :class="fondoCategoria(receta.categoria)"
    >
      <span aria-hidden="true">{{ receta.imagen }}</span>
    </div>

    <div class="flex flex-1 flex-col gap-3 p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-orange-600">
        {{ receta.categoria }}
      </p>
      <h2 class="text-lg font-bold leading-tight">{{ receta.nombre }}</h2>

      <div class="mt-auto flex flex-wrap items-center gap-2 text-sm">
        <span class="rounded-full bg-stone-100 px-2.5 py-0.5 text-stone-700">
          ⏱️ {{ receta.tiempo }} min
        </span>
        <span
          class="rounded-full px-2.5 py-0.5 font-medium"
          :class="colorDificultad(receta.dificultad)"
        >
          {{ receta.dificultad }}
        </span>
        <span class="rounded-full bg-stone-100 px-2.5 py-0.5 text-stone-700">
          🍽️ {{ receta.raciones }}
        </span>
      </div>
    </div>
  </article>
</template>