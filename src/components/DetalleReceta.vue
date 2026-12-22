<script setup>
// Contenido del detalle de una receta: datos, ingredientes y pasos.
// Se muestra dentro del slot por defecto del componente Modal.
// Permite ajustar las raciones y recalcula las cantidades de los ingredientes.
import { ref, computed, watch } from 'vue'
import { fondoCategoria, colorDificultad } from '../utils/estilos.js'
import { formatearCantidad } from '../utils/formato.js'

const props = defineProps({
  receta: {
    type: Object,
    required: true,
  },
})

const MIN_RACIONES = 1
const MAX_RACIONES = 20

// Raciones elegidas por el usuario (empiezan en las de la receta)
const raciones = ref(props.receta.raciones)

// Si se abre otra receta, se vuelve a sus raciones originales
watch(
  () => props.receta.id,
  () => {
    raciones.value = props.receta.raciones
  },
)

// Factor por el que se multiplican las cantidades
const factor = computed(() => raciones.value / props.receta.raciones)

// Ingredientes con la cantidad ya recalculada
const ingredientesAjustados = computed(() =>
  props.receta.ingredientes.map((ingrediente) => ({
    ...ingrediente,
    cantidad: ingrediente.cantidad * factor.value,
  })),
)

const haCambiado = computed(() => raciones.value !== props.receta.raciones)

// Escribe "1 ración" en singular y "2 raciones" en plural
function textoRaciones(numero) {
  return numero === 1 ? '1 ración' : `${numero} raciones`
}

function quitarRacion() {
  if (raciones.value > MIN_RACIONES) raciones.value--
}

function anadirRacion() {
  if (raciones.value < MAX_RACIONES) raciones.value++
}

function restablecer() {
  raciones.value = props.receta.raciones
}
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
        🍽️ Receta original: {{ textoRaciones(receta.raciones) }}
      </span>
    </div>
        <!-- Selector de raciones -->
    <div
      class="flex flex-col gap-3 rounded-2xl bg-orange-50 p-4 ring-1 ring-orange-200 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p class="font-semibold">Raciones</p>
        <p class="text-sm text-stone-500">Las cantidades se recalculan automáticamente.</p>
      </div>

      <div class="flex items-center gap-3">
        <button
          type="button"
          @click="quitarRacion"
          :disabled="raciones <= MIN_RACIONES"
          aria-label="Quitar una ración"
          class="h-10 w-10 rounded-full bg-white text-xl font-bold text-orange-600 shadow-sm ring-1 ring-orange-200 transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          −
        </button>
        <span class="w-10 text-center text-2xl font-bold" aria-live="polite">{{ raciones }}</span>
        <button
          type="button"
          @click="anadirRacion"
          :disabled="raciones >= MAX_RACIONES"
          aria-label="Añadir una ración"
          class="h-10 w-10 rounded-full bg-white text-xl font-bold text-orange-600 shadow-sm ring-1 ring-orange-200 transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          +
        </button>
        <button
          v-if="haCambiado"
          type="button"
          @click="restablecer"
          class="text-sm font-medium text-orange-700 hover:underline"
        >
          Restablecer
        </button>
      </div>
    </div>

    <!-- Ingredientes (con la cantidad recalculada) -->
    <section>
      <h3 class="mb-3 text-lg font-bold">
        Ingredientes
        <span class="text-sm font-normal text-stone-500">para {{ textoRaciones(raciones) }}</span>
      </h3>
      <ul class="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <li
          v-for="ingrediente in ingredientesAjustados"
          :key="ingrediente.nombre"
          class="flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition-colors duration-300"
          :class="haCambiado ? 'bg-orange-100' : 'bg-amber-50'"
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