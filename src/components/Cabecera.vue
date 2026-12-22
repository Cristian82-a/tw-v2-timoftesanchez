<script setup>
// Cabecera del recetario.
// Recibe por props el número total de recetas para mostrarlo.
defineProps({
  total: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <header class="bg-linear-to-r from-orange-600 to-amber-500 text-white shadow">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-6"
    >
      <div>
        <h1 class="text-2xl font-bold sm:text-3xl">🍳 Recetario</h1>
        <p class="mt-1 text-sm text-orange-50 sm:text-base">
          Busca, filtra y guarda tus recetas favoritas
        </p>
      </div>
      <span
        class="self-start rounded-full bg-white/20 px-3 py-1 text-sm font-medium sm:self-auto"
      >
        {{ total }} recetas
      </span>
    </div>
  </header>
</template>