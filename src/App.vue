<script setup>
// Componente raíz del recetario.
// De momento solo comprueba que Tailwind CSS funciona.
</script>

<template>
  <div class="min-h-screen bg-amber-50 text-stone-800">
    <header class="bg-linear-to-r from-orange-600 to-amber-500 text-white shadow">
      <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <h1 class="text-2xl font-bold sm:text-3xl">🍳 Recetario</h1>
        <p class="mt-1 text-sm text-orange-50 sm:text-base">
          Busca, filtra y guarda tus recetas favoritas
        </p>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <p class="rounded-xl bg-white p-6 shadow-sm">
        Tailwind CSS funciona correctamente ✅
      </p>
    </main>
  </div>
</template>