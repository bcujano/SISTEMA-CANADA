/** Validadores para lo que se lee del navegador: un dato viejo o dañado se descarta. */
export const esListaDeTextos = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === 'string')
