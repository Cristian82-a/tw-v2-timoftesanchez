<script setup>
// Lista de la compra generada a partir de las recetas favoritas.
// Suma los ingredientes repetidos y permite marcar los que ya se han comprado.
import { ref, computed } from 'vue'
import { generarListaCompra } from '../utils/listaCompra.js'
import { formatearCantidad } from '../utils/formato.js'

const props = defineProps({
  recetas: {
    type: Array,
    required: true,
  },
})

// Lista calculada a partir de las recetas recibidas
const lista = computed(() => generarListaCompra(props.recetas))

// Claves de los ingredientes marcados como comprados
const comprados = ref([])

function estaComprado(clave) {
  return comprados.value.includes(clave)
}

function alternarComprado(clave) {
  if (estaComprado(clave)) {
    comprados.value = comprados.value.filter((c) => c !== clave)
  } else {
    comprados.value = [...comprados.value, clave]
  }
}

function desmarcarTodo() {
  comprados.value = []
}

// Ingredientes que todavía faltan por comprar
const pendientes = computed(
  () => lista.value.filter((elemento) => !estaComprado(elemento.clave)).length,
)
</script>

<template>
  <!-- Sin favoritas: mensaje -->
  <div v-if="recetas.length === 0" class="py-6 text-center">
    <p class="text-4xl" aria-hidden="true">🛒</p>
    <p class="mt-2 font-semibold">Tu lista está vacía</p>
    <p class="text-sm text-stone-500">
      Marca recetas como favoritas con el corazón y sus ingredientes aparecerán aquí.
    </p>
  </div>

  <div v-else class="flex flex-col gap-5">
    <!-- Recetas incluidas -->
    <div>
      <p class="mb-2 text-sm text-stone-500">
        Ingredientes de tus {{ recetas.length }} recetas favoritas (raciones originales):
      </p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="receta in recetas"
          :key="receta.id"
          class="rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-700"
        >
          {{ receta.imagen }} {{ receta.nombre }}
        </span>
      </div>
    </div>

    <!-- Progreso -->
    <div class="flex items-center justify-between gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm">
      <p>
        <strong>{{ pendientes }}</strong> de {{ lista.length }} ingredientes por comprar
      </p>
      <button
        v-if="comprados.length > 0"
        type="button"
        @click="desmarcarTodo"
        class="font-medium text-orange-700 hover:underline"
      >
        Desmarcar todo
      </button>
    </div>

    <!-- Ingredientes -->
    <ul class="flex flex-col gap-2">
      <li v-for="elemento in lista" :key="elemento.clave">
        <label
          class="flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2 transition duration-200"
          :class="
            estaComprado(elemento.clave)
              ? 'border-emerald-200 bg-emerald-50 opacity-70'
              : 'border-stone-200 bg-white hover:border-orange-300'
          "
        >
          <input
            type="checkbox"
            :checked="estaComprado(elemento.clave)"
            @change="alternarComprado(elemento.clave)"
            class="mt-1 h-4 w-4 accent-emerald-600"
          />
          <span class="flex-1">
            <span
              class="font-medium"
              :class="{ 'text-stone-400 line-through': estaComprado(elemento.clave) }"
            >
              {{ elemento.nombre }}
            </span>
            <span class="block text-xs text-stone-500">
              Para: {{ elemento.recetas.join(', ') }}
            </span>
          </span>
          <span class="shrink-0 font-semibold text-orange-700">
            {{ formatearCantidad(elemento.cantidad, elemento.unidad) }}
          </span>
        </label>
      </li>
    </ul>
  </div>
</template>