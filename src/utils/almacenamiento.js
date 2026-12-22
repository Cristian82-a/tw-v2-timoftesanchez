// Funciones para guardar y leer datos en el localStorage del navegador.
// Los datos se guardan como texto JSON.
// Se usa try/catch porque localStorage puede fallar (modo privado, datos corruptos...).

export function leerDato(clave, valorPorDefecto) {
  try {
    const texto = localStorage.getItem(clave)
    return texto === null ? valorPorDefecto : JSON.parse(texto)
  } catch {
    return valorPorDefecto
  }
}

export function guardarDato(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    // Si no se puede guardar, la app sigue funcionando sin persistencia
  }
}