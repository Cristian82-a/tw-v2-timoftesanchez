<script setup>
// Componente raíz del recetario.
// Carga las recetas del JSON, las filtra con un computed, las muestra en una rejilla,
// abre el detalle en un modal, gestiona las favoritas (guardadas en localStorage)
// y genera la lista de la compra con las favoritas.
import { ref, computed, watch } from 'vue'
import recetasJson from './data/recetas.json'
import { coincideBusqueda, coincideFiltros, obtenerCategorias } from './utils/filtros.js'
import { leerDato, guardarDato } from './utils/almacenamiento.js'
import Cabecera from './components/Cabecera.vue'
import Buscador from './components/Buscador.vue'
import Filtros from './components/Filtros.vue'
import TarjetaReceta from './components/TarjetaReceta.vue'
import Modal from './components/Modal.vue'
import DetalleReceta from './components/DetalleReceta.vue'
import ListaCompra from './components/ListaCompra.vue'

// Clave con la que se guardan las favoritas en localStorage
const CLAVE_FAVORITAS = 'recetario-favoritas'

// Lista de recetas (reactiva)
const recetas = ref(recetasJson)

// Estado de la búsqueda y de los filtros (enlazados con v-model)
const busqueda = ref('')
const categoria = ref('Todas')
const dificultad = ref('Todas')
const soloFavoritas = ref(false)

// Favoritas: lista con los id de las recetas marcadas.
// Al arrancar se leen de localStorage (si no hay nada, empieza vacía).
const favoritas = ref(leerDato(CLAVE_FAVORITAS, []))

// Cada vez que cambian las favoritas, se guardan en localStorage
watch(favoritas, (nuevasFavoritas) => {
  guardarDato(CLAVE_FAVORITAS, nuevasFavoritas)
})

function esFavorita(id) {
  return favoritas.value.includes(id)
}

// Si la receta ya es favorita la quita; si no, la añade
function alternarFavorita(id) {
  if (esFavorita(id)) {
    favoritas.value = favoritas.value.filter((idFavorita) => idFavorita !== id)
  } else {
    favoritas.value = [...favoritas.value, id]
  }
}

// Recetas completas que están marcadas como favoritas (para la lista de la compra)
const recetasFavoritas = computed(() =>
  recetas.value.filter((receta) => esFavorita(receta.id)),
)

// Categorías disponibles, sacadas del propio JSON
const categorias = computed(() => obtenerCategorias(recetas.value))

// Recetas que cumplen la búsqueda, los filtros y (si está activo) el de favoritas
const recetasFiltradas = computed(() =>
  recetas.value.filter(
    (receta) =>
      coincideBusqueda(receta, busqueda.value) &&
      coincideFiltros(receta, categoria.value, dificultad.value) &&
      (!soloFavoritas.value || esFavorita(receta.id)),
  ),
)

// Indica si hay algún filtro o búsqueda activos
const hayFiltrosActivos = computed(
  () =>
    busqueda.value !== '' ||
    categoria.value !== 'Todas' ||
    dificultad.value !== 'Todas' ||
    soloFavoritas.value,
)

// Vuelve a mostrar todas las recetas
function limpiarFiltros() {
  busqueda.value = ''
  categoria.value = 'Todas'
  dificultad.value = 'Todas'
  soloFavoritas.value = false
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

// Estado del modal de la lista de la compra (reutiliza el mismo componente Modal)
const listaAbierta = ref(false)
</script>
<template>
  <div class="min-h-screen bg-amber-50 text-stone-800">
    <Cabecera
      :total="recetas.length"
      :total-favoritas="favoritas.length"
      @abrir-lista="listaAbierta = true"
    />

    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div class="flex flex-col gap-4">
        <!-- Buscador con v-model (usa la prop modelValue y el evento update:modelValue) -->
        <Buscador v-model="busqueda" />

        <!-- Filtros con tres v-model con nombre -->
        <Filtros
          :categorias="categorias"
          :total-favoritas="favoritas.length"
          v-model:categoria="categoria"
          v-model:dificultad="dificultad"
          v-model:solo-favoritas="soloFavoritas"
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
          :es-favorita="esFavorita(receta.id)"
          @abrir="abrirDetalle"
          @favorito="alternarFavorita"
        />
      </section>

      <!-- Mensaje cuando se piden favoritas y no hay ninguna -->
      <div
        v-else-if="soloFavoritas && favoritas.length === 0"
        class="mt-4 rounded-2xl border-2 border-dashed border-red-200 bg-white p-10 text-center"
      >
        <p class="text-4xl" aria-hidden="true">🤍</p>
        <p class="mt-2 font-semibold">Todavía no tienes recetas favoritas</p>
        <p class="text-sm text-stone-500">Pulsa el corazón de una receta para guardarla aquí.</p>
      </div>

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

    <!-- Modal de detalle: el contenido se le pasa por slots -->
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

      <!-- Slot "pie": favorita y cerrar -->
      <template #pie>
        <div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            v-if="recetaSeleccionada"
            type="button"
            @click="alternarFavorita(recetaSeleccionada.id)"
            class="rounded-xl px-5 py-2 font-semibold transition"
            :class="
              esFavorita(recetaSeleccionada.id)
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-red-50 text-red-700 hover:bg-red-100'
            "
          >
            {{ esFavorita(recetaSeleccionada.id) ? '❤️ Quitar de favoritas' : '🤍 Añadir a favoritas' }}
          </button>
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

    <!-- Modal de la lista de la compra: reutiliza el mismo componente Modal.
         No pasa slot "cabecera", así que se usa el título por defecto (prop titulo). -->
    <Modal
      :abierto="listaAbierta"
      titulo="🛒 Lista de la compra"
      @cerrar="listaAbierta = false"
    >
      <ListaCompra :recetas="recetasFavoritas" />
    </Modal>
  </div>
</template>