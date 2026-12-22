<script setup>
// Campo de búsqueda por nombre o ingrediente.
// Funciona con v-model: recibe el texto en la prop modelValue
// y avisa al padre de cada cambio con el evento update:modelValue.
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

function actualizar(evento) {
  emit('update:modelValue', evento.target.value)
}

function limpiar() {
  emit('update:modelValue', '')
}
</script>

<template>
  <div class="relative">
    <span
      class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-stone-400"
      aria-hidden="true"
    >
      🔍
    </span>
    <input
      type="search"
      :value="modelValue"
      @input="actualizar"
      placeholder="Busca por nombre o ingrediente (ej.: huevos)"
      aria-label="Buscar recetas por nombre o ingrediente"
      class="w-full rounded-xl border border-stone-200 bg-white py-3 pl-10 pr-10 shadow-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
    />
    <button
      v-if="modelValue"
      type="button"
      @click="limpiar"
      aria-label="Borrar búsqueda"
      class="absolute inset-y-0 right-3 my-auto h-7 w-7 rounded-full text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
    >
      ✕
    </button>
  </div>
</template>