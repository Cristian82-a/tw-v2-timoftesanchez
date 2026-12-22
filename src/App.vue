<script setup>
// Componente raíz del recetario.
// Carga las recetas del JSON, las filtra con un computed y las muestra en una rejilla.
import { ref, computed } from 'vue'
import recetasJson from './data/recetas.json'
import { coincideBusqueda } from './utils/filtros.js'
import Cabecera from './components/Cabecera.vue'
import Buscador from './components/Buscador.vue'
import TarjetaReceta from './components/TarjetaReceta.vue'

// Lista de recetas (reactiva)
const recetas = ref(recetasJson)

// Texto del buscador, enlazado con v-model
const busqueda = ref('')

// Recetas que coinciden con la búsqueda (se recalcula sola al cambiar busqueda)
const recetasFiltradas = computed(() =>
  recetas.value.filter((receta) => coincideBusqueda(receta, busqueda.value)),
)
</script>

<template>
  <div class="min-h-screen bg-amber-50 text-stone-800">
    <Cabecera :total="recetas.length" />

    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <!-- Buscador con v-model (usa la prop modelValue y el evento update:modelValue) -->
      <Buscador v-model="busqueda" />

      <p class="mt-4 text-sm text-stone-500">
        Mostrando <strong class="text-stone-800">{{ recetasFiltradas.length }}</strong>
        de {{ recetas.length }} recetas
      </p>

      <!-- Rejilla: 1 columna en móvil, 2 en tablet y 3 en escritorio -->
      <section
        v-if="recetasFiltradas.length > 0"
        class="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <TarjetaReceta
          v-for="receta in recetasFiltradas"
          :key="receta.id"
          :receta="receta"
        />
      </section>

      <!-- Mensaje cuando ninguna receta coincide -->
      <div
        v-else
        class="mt-4 rounded-2xl border-2 border-dashed border-stone-300 bg-white p-10 text-center"
      >
        <p class="text-4xl" aria-hidden="true">🤷</p>
        <p class="mt-2 font-semibold">No hay recetas que coincidan</p>
        <p class="text-sm text-stone-500">Prueba con otro nombre o ingrediente.</p>
      </div>
    </main>
  </div>
</template>