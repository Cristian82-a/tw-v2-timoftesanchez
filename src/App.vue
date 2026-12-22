<script setup>
// Componente raíz del recetario.
// Carga las recetas del JSON, las filtra con un computed, las muestra en una rejilla
// y abre el detalle de cada receta en un modal.
import { ref, computed } from 'vue'
import recetasJson from './data/recetas.json'
import { coincideBusqueda, coincideFiltros, obtenerCategorias } from './utils/filtros.js'
import Cabecera from './components/Cabecera.vue'
import Buscador from './components/Buscador.vue'
import Filtros from './components/Filtros.vue'
import TarjetaReceta from './components/TarjetaReceta.vue'
import Modal from './components/Modal.vue'
import DetalleReceta from './components/DetalleReceta.vue'

// Lista de recetas (reactiva)
const recetas = ref(recetasJson)

// Estado de la búsqueda y de los filtros (enlazados con v-model)
const busqueda = ref('')
const categoria = ref('Todas')
const dificultad = ref('Todas')

// Categorías disponibles, sacadas del propio JSON
const categorias = computed(() => obtenerCategorias(recetas.value))

// Recetas que cumplen la búsqueda Y los filtros a la vez
const recetasFiltradas = computed(() =>
  recetas.value.filter(
    (receta) =>
      coincideBusqueda(receta, busqueda.value) &&
      coincideFiltros(receta, categoria.value, dificultad.value),
  ),
)

// Indica si hay algún filtro o búsqueda activos
const hayFiltrosActivos = computed(
  () => busqueda.value !== '' || categoria.value !== 'Todas' || dificultad.value !== 'Todas',
)

// Vuelve a mostrar todas las recetas
function limpiarFiltros() {
  busqueda.value = ''
  categoria.value = 'Todas'
  dificultad.value = 'Todas'
}

// Estado del modal de detalle.
// La receta se guarda aparte para que su contenido no desaparezca
// mientras se ejecuta la animación de cierre.
const modalAbierto = ref(false)
const recetaSeleccionada = ref(null)

function abrirDetalle(receta) {
  recetaSeleccionada.value = receta
  modalAbierto.value = true
}

function cerrarDetalle() {
  modalAbierto.value = false
}
</script>

<template>
  <div class="min-h-screen bg-amber-50 text-stone-800">
    <Cabecera :total="recetas.length" />

    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div class="flex flex-col gap-4">
        <!-- Buscador con v-model (usa la prop modelValue y el evento update:modelValue) -->
        <Buscador v-model="busqueda" />

        <!-- Filtros con dos v-model con nombre -->
        <Filtros
          :categorias="categorias"
          v-model:categoria="categoria"
          v-model:dificultad="dificultad"
        />
      </div>

      <div class="mt-4 flex items-center justify-between gap-2 text-sm text-stone-500">
        <p>
          Mostrando <strong class="text-stone-800">{{ recetasFiltradas.length }}</strong>
          de {{ recetas.length }} recetas
        </p>
        <button
          v-if="hayFiltrosActivos"
          type="button"
          @click="limpiarFiltros"
          class="font-medium text-orange-600 transition hover:text-orange-800 hover:underline"
        >
          Limpiar filtros
        </button>
      </div>

      <!-- Rejilla: 1 columna en móvil, 2 en tablet y 3 en escritorio -->
      <section
        v-if="recetasFiltradas.length > 0"
        class="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <TarjetaReceta
          v-for="receta in recetasFiltradas"
          :key="receta.id"
          :receta="receta"
          @abrir="abrirDetalle"
        />
      </section>

      <!-- Mensaje cuando ninguna receta coincide -->
      <div
        v-else
        class="mt-4 rounded-2xl border-2 border-dashed border-stone-300 bg-white p-10 text-center"
      >
        <p class="text-4xl" aria-hidden="true">🤷</p>
        <p class="mt-2 font-semibold">No hay recetas que coincidan</p>
        <p class="text-sm text-stone-500">Prueba con otra búsqueda o cambia los filtros.</p>
      </div>
    </main>

    <!-- Modal reutilizable: el contenido se le pasa por slots -->
    <Modal
      :abierto="modalAbierto"
      :titulo="recetaSeleccionada?.nombre ?? ''"
      @cerrar="cerrarDetalle"
    >
      <!-- Slot "cabecera" -->
      <template #cabecera>
        <div v-if="recetaSeleccionada">
          <p class="text-xs font-semibold uppercase tracking-wide text-orange-600">
            {{ recetaSeleccionada.categoria }}
          </p>
          <h2 class="text-xl font-bold sm:text-2xl">{{ recetaSeleccionada.nombre }}</h2>
        </div>
      </template>

      <!-- Slot por defecto: el detalle de la receta -->
      <DetalleReceta v-if="recetaSeleccionada" :receta="recetaSeleccionada" />

      <!-- Slot "pie" -->
      <template #pie>
        <div class="flex justify-end">
          <button
            type="button"
            @click="cerrarDetalle"
            class="rounded-xl bg-stone-100 px-5 py-2 font-semibold text-stone-700 transition hover:bg-stone-200"
          >
            Cerrar
          </button>
        </div>
      </template>
    </Modal>
  </div>
</template>