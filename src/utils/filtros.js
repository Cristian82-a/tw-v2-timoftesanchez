// Pasa un texto a minúsculas y le quita las tildes,
// para que "César" y "cesar" se consideren iguales al buscar.
export function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

// Indica si una receta coincide con el texto buscado,
// comparándolo con su nombre y con el nombre de cada ingrediente.
export function coincideBusqueda(receta, texto) {
  const buscado = normalizar(texto)
  if (buscado === '') return true

  const enNombre = normalizar(receta.nombre).includes(buscado)
  const enIngredientes = receta.ingredientes.some((ingrediente) =>
    normalizar(ingrediente.nombre).includes(buscado),
  )

  return enNombre || enIngredientes
}

// Indica si una receta cumple la categoría y la dificultad elegidas.
// 'Todas' significa que ese filtro no se aplica.
export function coincideFiltros(receta, categoria, dificultad) {
  const okCategoria = categoria === 'Todas' || receta.categoria === categoria
  const okDificultad = dificultad === 'Todas' || receta.dificultad === dificultad
  return okCategoria && okDificultad
}

// Devuelve la lista de categorías sin repetir, en el orden en que aparecen.
export function obtenerCategorias(recetas) {
  return [...new Set(recetas.map((receta) => receta.categoria))]
}