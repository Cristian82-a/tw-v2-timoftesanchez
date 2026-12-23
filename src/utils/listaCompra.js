import { normalizar } from './filtros.js'

// Genera la lista de la compra a partir de varias recetas.
// Si un ingrediente aparece en varias recetas con la misma unidad, se suman las cantidades.
// Devuelve una lista ordenada alfabéticamente con: clave, nombre, unidad, cantidad y recetas.
export function generarListaCompra(recetas) {
  const mapa = new Map()

  for (const receta of recetas) {
    for (const ingrediente of receta.ingredientes) {
      // La clave une el nombre (sin tildes ni mayúsculas) y la unidad
      const clave = `${normalizar(ingrediente.nombre)}|${ingrediente.unidad}`

      if (!mapa.has(clave)) {
        mapa.set(clave, {
          clave,
          nombre: ingrediente.nombre,
          unidad: ingrediente.unidad,
          cantidad: 0,
          recetas: [],
        })
      }

      const elemento = mapa.get(clave)
      elemento.cantidad += ingrediente.cantidad
      elemento.recetas.push(receta.nombre)
    }
  }

  return [...mapa.values()].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
}
