<script setup>
// Componente raíz del recetario.
// Carga las recetas del JSON y las muestra en una rejilla responsive.
import { ref } from 'vue'
import recetasJson from './data/recetas.json'
import Cabecera from './components/Cabecera.vue'
import TarjetaReceta from './components/TarjetaReceta.vue'

// Lista de recetas (reactiva)
const recetas = ref(recetasJson)
</script>

<template>
  <div class="min-h-screen bg-amber-50 text-stone-800">
    <Cabecera :total="recetas.length" />

    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <!-- Rejilla: 1 columna en móvil, 2 en tablet y 3 en escritorio -->
      <section class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <TarjetaReceta
          v-for="receta in recetas"
          :key="receta.id"
          :receta="receta"
        />
      </section>
    </main>
  </div>
</template>