<script setup>
// Cabecera del recetario.
// Muestra el número total de recetas y el botón de la lista de la compra.
// Al pulsar el botón avisa al padre con el evento "abrirLista".
defineProps({
  total: {
    type: Number,
    required: true,
  },
  totalFavoritas: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['abrirLista'])
</script>

<template>
  <header class="bg-linear-to-r from-orange-600 to-amber-500 text-white shadow">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-6"
    >
      <div>
        <h1 class="text-2xl font-bold sm:text-3xl">🍳 Recetario</h1>
        <p class="mt-1 text-sm text-orange-50 sm:text-base">
          Busca, filtra y guarda tus recetas favoritas
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-full bg-white/20 px-3 py-1 text-sm font-medium">
          {{ total }} recetas
        </span>
        <button
          type="button"
          @click="emit('abrirLista')"
          class="flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-orange-700 shadow transition duration-200 hover:scale-105 hover:bg-orange-50"
        >
          🛒 Lista de la compra
          <span class="rounded-full bg-orange-100 px-2 text-xs font-bold">{{ totalFavoritas }}</span>
        </button>
      </div>
    </div>
  </header>
</template>