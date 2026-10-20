/** Lectores de lo guardado: devuelven el dato si es válido y null si está viejo o dañado. */
export const leerListaDeTextos = (v: unknown): string[] | null =>
  Array.isArray(v) && v.every((x) => typeof x === 'string') ? v : null
