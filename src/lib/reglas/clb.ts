import { PRUEBAS, type Prueba } from './datos/idiomas-2026-10'
import { HABILIDADES, type Habilidad, type NivelesIdioma } from './tipos'

/** Nivel CLB/NCLC de una nota en una habilidad. Una nota bajo el último umbral da 0. */
export function nivelDe(prueba: Prueba, habilidad: Habilidad, nota: number): number {
  const umbrales = PRUEBAS[prueba].umbrales[habilidad]
  return umbrales.find((u) => nota >= u.minimo)?.nivel ?? 0
}

/** Convierte las cuatro notas de una prueba a niveles CLB/NCLC. */
export function nivelesDe(prueba: Prueba, notas: Record<Habilidad, number>): NivelesIdioma {
  return Object.fromEntries(
    HABILIDADES.map((h) => [h, nivelDe(prueba, h, notas[h])]),
  ) as NivelesIdioma
}

export const SIN_PRUEBA: NivelesIdioma = { habla: 0, escucha: 0, lectura: 0, escritura: 0 }

export function idiomaDe(prueba: Prueba) {
  return PRUEBAS[prueba].idioma
}
