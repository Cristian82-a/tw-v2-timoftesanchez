<script setup>
// Modal reutilizable hecho a mano con Tailwind (sin librerías).
// - Se teletransporta al <body> con <Teleport> para quedar por encima de todo.
// - Se cierra con la X, con la tecla Escape o pulsando fuera (en el fondo oscuro).
// - Su contenido llega por slots: "cabecera", el slot por defecto y "pie".
import { watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  abierto: {
    type: Boolean,
    required: true,
  },
  titulo: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['cerrar'])

function cerrar() {
  emit('cerrar')
}

// Cierra el modal al pulsar Escape
function alPulsarTecla(evento) {
  if (evento.key === 'Escape' && props.abierto) {
    cerrar()
  }
}

onMounted(() => document.addEventListener('keydown', alPulsarTecla))
onBeforeUnmount(() => document.removeEventListener('keydown', alPulsarTecla))

// Mientras el modal está abierto, la página de fondo no hace scroll
watch(
  () => props.abierto,
  (abierto) => {
    document.body.style.overflow = abierto ? 'hidden' : ''
  },
)
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <!-- Fondo oscuro: @click.self cierra solo si se pulsa el fondo, no la ventana -->
      <div
        v-if="abierto"
        class="fixed inset-0 z-50 flex items-end justify-center bg-stone-900/60 backdrop-blur-sm sm:items-center sm:p-4"
        @click.self="cerrar"
      >
        <!-- Ventana del modal -->
        <div
          role="dialog"
          aria-modal="true"
          :aria-label="titulo"
          class="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        >
          <header class="flex items-start justify-between gap-4 border-b border-stone-100 p-4 sm:p-5">
            <slot name="cabecera">
              <h2 class="text-xl font-bold">{{ titulo }}</h2>
            </slot>
            <button
              type="button"
              @click="cerrar"
              aria-label="Cerrar"
              class="h-9 w-9 shrink-0 rounded-full bg-stone-100 text-stone-500 transition hover:bg-orange-100 hover:text-orange-700"
            >
              ✕
            </button>
          </header>

          <div class="overflow-y-auto p-4 sm:p-6">
            <slot />
          </div>

          <footer v-if="$slots.pie" class="border-t border-stone-100 p-4">
            <slot name="pie" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>