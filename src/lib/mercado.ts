import { type ArchivoDemanda, teerDeNoc } from './ingesta/tipos'

/** Cálculos del panel de mercado laboral sobre los avisos oficiales del Job Bank. */

export type FilaRanking = {
  noc: string
  nombre: string
  avisos: number
  vacantes: number
}

/**
 * Ocupaciones con más avisos en el último mes, en todo Canadá o en una provincia, opcionalmente
 * de un solo nivel (TEER).
 */
export function rankingDemanda(
  d: ArchivoDemanda,
  filtros: { provincia: string; teer: string },
  max = 15,
): FilaRanking[] {
  const filas: FilaRanking[] = []
  for (const [noc, o] of Object.entries(d.ocupaciones)) {
    if (filtros.teer !== '' && teerDeNoc(noc) !== Number(filtros.teer)) continue
    const base = filtros.provincia ? o.por_provincia[filtros.provincia] : o
    if (!base || base.avisos === 0) continue
    filas.push({ noc, nombre: o.nombre, avisos: base.avisos, vacantes: base.vacantes })
  }
  return filas.sort((a, b) => b.avisos - a.avisos || b.vacantes - a.vacantes).slice(0, max)
}

/** Provincias con avisos, de más a menos, para el selector. */
export function provinciasConDemanda(d: ArchivoDemanda) {
  const cuenta = new Map<string, number>()
  for (const o of Object.values(d.ocupaciones)) {
    for (const [p, v] of Object.entries(o.por_provincia))
      cuenta.set(p, (cuenta.get(p) ?? 0) + v.avisos)
  }
  return [...cuenta.entries()].filter(([p]) => p !== 'Sin dato').sort((a, b) => b[1] - a[1])
}

/** Cambio entre el primer y el último mes de la serie; null si no hay base para compararlo. */
export function tendencia(serie: number[]) {
  const primero = serie[0]
  const ultimo = serie[serie.length - 1]
  if (!primero || ultimo === undefined || serie.length < 2) return null
  return Math.round(((ultimo - primero) / primero) * 100)
}
