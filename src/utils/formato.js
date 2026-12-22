// Formatea una cantidad con como máximo 1 decimal y coma decimal (formato español).
// Ejemplos: 600 -> "600", 1.5 -> "1,5", 0.333 -> "0,3"
export function formatearNumero(numero) {
  return new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 }).format(numero)
}

// Devuelve la cantidad de un ingrediente lista para mostrar, por ejemplo "600 g".
export function formatearCantidad(cantidad, unidad) {
  return `${formatearNumero(cantidad)} ${unidad}`
}