// Colores de fondo (degradado) para la "imagen" de cada categoría
export const FONDO_CATEGORIA = {
  Entrantes: 'from-lime-100 to-emerald-200',
  Principales: 'from-orange-100 to-red-200',
  Desayunos: 'from-yellow-100 to-amber-200',
  Postres: 'from-pink-100 to-fuchsia-200',
}

// Colores de la etiqueta de dificultad
export const COLOR_DIFICULTAD = {
  Fácil: 'bg-emerald-100 text-emerald-800',
  Media: 'bg-amber-100 text-amber-800',
  Difícil: 'bg-red-100 text-red-800',
}

// Devuelve el degradado de una categoría (o uno gris si no existe)
export function fondoCategoria(categoria) {
  return FONDO_CATEGORIA[categoria] ?? 'from-stone-100 to-stone-200'
}

// Devuelve los colores de una dificultad (o grises si no existe)
export function colorDificultad(dificultad) {
  return COLOR_DIFICULTAD[dificultad] ?? 'bg-stone-100 text-stone-800'
}