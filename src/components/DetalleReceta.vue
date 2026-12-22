<script setup>
// Contenido del detalle de una receta: datos, ingredientes y pasos.
// Se muestra dentro del slot por defecto del componente Modal.
import { fondoCategoria, colorDificultad } from '../utils/estilos.js'
import { formatearCantidad } from '../utils/formato.js'

defineProps({
  receta: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- "Imagen" y datos principales -->
    <div
      class="flex h-40 items-center justify-center rounded-2xl bg-linear-to-br text-7xl"
      :class="fondoCategoria(receta.categoria)"
    >
      <span aria-hidden="true">{{ receta.imagen }}</span>
    </div>

    <div class="flex flex-wrap gap-2 text-sm">
      <span class="rounded-full bg-orange-100 px-3 py-1 font-medium text-orange-800">
        {{ receta.categoria }}
      </span>
      <span class="rounded-full px-3 py-1 font-medium" :class="colorDificultad(receta.dificultad)">
        {{ receta.dificultad }}
      </span>
      <span class="rounded-full bg-stone-100 px-3 py-1 text-stone-700">
        ⏱️ {{ receta.tiempo }} min
      </span>
      <span class="rounded-full bg-stone-100 px-3 py-1 text-stone-700">
        🍽️ {{ receta.raciones }} raciones
      </span>
    </div>

    <!-- Ingredientes -->
    <section>
      <h3 class="mb-3 text-lg font-bold">Ingredientes</h3>
      <ul class="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <li
          v-for="ingrediente in receta.ingredientes"
          :key="ingrediente.nombre"
          class="flex items-center justify-between gap-3 rounded-xl bg-amber-50 px-3 py-2"
        >
          <span>{{ ingrediente.nombre }}</span>
          <span class="shrink-0 font-semibold text-orange-700">
            {{ formatearCantidad(ingrediente.cantidad, ingrediente.unidad) }}
          </span>
        </li>
      </ul>
    </section>

    <!-- Pasos -->
    <section>
      <h3 class="mb-3 text-lg font-bold">Preparación</h3>
      <ol class="flex flex-col gap-3">
        <li v-for="(paso, indice) in receta.pasos" :key="indice" class="flex gap-3">
          <span
            class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white"
          >
            {{ indice + 1 }}
          </span>
          <p class="pt-0.5 text-stone-700">{{ paso }}</p>
        </li>
      </ol>
    </section>
  </div>
</template>