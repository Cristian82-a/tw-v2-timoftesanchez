<script setup>
// Filtros del recetario: chips de categoría, desplegable de dificultad
// y botón para ver solo las favoritas.
// Usa tres v-model con nombre: v-model:categoria, v-model:dificultad y v-model:soloFavoritas.
const props = defineProps({
  categorias: {
    type: Array,
    required: true,
  },
  categoria: {
    type: String,
    default: 'Todas',
  },
  dificultad: {
    type: String,
    default: 'Todas',
  },
  soloFavoritas: {
    type: Boolean,
    default: false,
  },
  totalFavoritas: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['update:categoria', 'update:dificultad', 'update:soloFavoritas'])

const DIFICULTADES = ['Todas', 'Fácil', 'Media', 'Difícil']

function elegirCategoria(nombre) {
  emit('update:categoria', nombre)
}

function elegirDificultad(evento) {
  emit('update:dificultad', evento.target.value)
}

function alternarSoloFavoritas() {
  emit('update:soloFavoritas', !props.soloFavoritas)
}
</script>

<template>
  <!-- En móvil y tablet: chips arriba y desplegable debajo.
       En escritorio (lg, 1024 px o más): los dos en la misma fila. -->
  <div class="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 lg:flex-row lg:items-end lg:justify-between">
    <!-- Chips de categoría -->
    <div>
      <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-500">Categoría</p>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="nombre in ['Todas', ...categorias]"
          :key="nombre"
          type="button"
          @click="elegirCategoria(nombre)"
          :aria-pressed="categoria === nombre"
          class="rounded-full border px-4 py-1.5 text-sm font-medium transition duration-200"
          :class="
            categoria === nombre
              ? 'border-orange-500 bg-orange-500 text-white shadow'
              : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-orange-300 hover:bg-orange-50'
          "
        >
          {{ nombre }}
        </button>
      </div>
    </div>

    <!-- Dificultad y favoritas -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end lg:w-auto">
      <label class="flex flex-1 flex-col gap-2 lg:w-56 lg:flex-none">
        <span class="text-xs font-semibold uppercase tracking-wide text-stone-500">Dificultad</span>
        <select
          :value="dificultad"
          @change="elegirDificultad"
          class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
        >
          <option v-for="nivel in DIFICULTADES" :key="nivel" :value="nivel">
            {{ nivel === 'Todas' ? 'Todas las dificultades' : nivel }}
          </option>
        </select>
      </label>

      <!-- Botón para ver solo favoritas (estilo condicional según soloFavoritas) -->
      <button
        type="button"
        @click="alternarSoloFavoritas"
        :aria-pressed="soloFavoritas"
        class="flex items-center justify-center gap-2 rounded-xl border px-4 py-2 font-medium transition duration-200"
        :class="
          soloFavoritas
            ? 'border-red-400 bg-red-500 text-white shadow'
            : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-red-300 hover:bg-red-50'
        "
      >
        <span aria-hidden="true">{{ soloFavoritas ? '❤️' : '🤍' }}</span>
        Solo favoritas
        <span
          class="rounded-full px-2 text-xs font-bold"
          :class="soloFavoritas ? 'bg-white/25' : 'bg-stone-200'"
        >
          {{ totalFavoritas }}
        </span>
      </button>
    </div>
  </div>
</template>