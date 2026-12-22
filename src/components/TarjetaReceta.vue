<script setup>
// Tarjeta que muestra el resumen de una receta del catálogo.
// - Al pulsar "Ver receta" avisa al padre con el evento "abrir".
// - Al pulsar el corazón avisa al padre con el evento "favorito".
import { fondoCategoria, colorDificultad } from '../utils/estilos.js'

const props = defineProps({
  receta: {
    type: Object,
    required: true,
  },
  esFavorita: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['abrir', 'favorito'])

function abrirDetalle() {
  emit('abrir', props.receta)
}

function alternarFavorita() {
  emit('favorito', props.receta.id)
}
</script>

<template>
  <article
    class="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
  >
    <!-- "Imagen" de la receta: emoji grande sobre degradado de su categoría -->
    <div
      class="relative flex h-36 items-center justify-center bg-linear-to-br text-6xl"
      :class="fondoCategoria(receta.categoria)"
    >
      <span aria-hidden="true">{{ receta.imagen }}</span>

      <!-- Botón de favorita (estilo condicional según esFavorita) -->
      <button
        type="button"
        @click="alternarFavorita"
        :aria-pressed="esFavorita"
        :aria-label="esFavorita ? 'Quitar de favoritas' : 'Añadir a favoritas'"
        class="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-xl shadow transition duration-200 hover:scale-110 active:scale-95"
        :class="esFavorita ? 'bg-red-50 ring-2 ring-red-300' : 'bg-white/90'"
      >
        {{ esFavorita ? '❤️' : '🤍' }}
      </button>
    </div>

    <div class="flex flex-1 flex-col gap-3 p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-orange-600">
        {{ receta.categoria }}
      </p>
      <h2 class="text-lg font-bold leading-tight">{{ receta.nombre }}</h2>

      <div class="flex flex-wrap items-center gap-2 text-sm">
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

      <button
        type="button"
        @click="abrirDetalle"
        class="mt-auto rounded-xl bg-orange-500 px-4 py-2 font-semibold text-white transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300"
      >
        Ver receta →
      </button>
    </div>
  </article>
</template>