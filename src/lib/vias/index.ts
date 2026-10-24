import { ESTUDIO } from './estudio'
import { FAMILIA } from './familia'
import { HUMANITARIAS, RECURSOS } from './humanitarias'
import { PROTECCION } from './proteccion'
import { RESIDENCIA } from './residencia'
import type { Entrada } from './senales'
import type { Lectura, Nivel, Via } from './tipos'
import { TRABAJO } from './trabajo'
import { TRATADOS } from './tratados'

/** Todas las vías conocidas, abiertas y cerradas: las cerradas se muestran para que nadie pague por ellas. */
export const VIAS: Via[] = [
  ...RESIDENCIA,
  ...TRABAJO,
  ...TRATADOS,
  ...ESTUDIO,
  ...FAMILIA,
  ...PROTECCION,
  ...HUMANITARIAS,
  ...RECURSOS,
]

const ORDEN: Record<Nivel, number> = { aplica: 0, posible: 1, falta_dato: 2, no_hoy: 3 }

export type Puerta = { via: Via; lectura: Lectura }

/** Lee todas las vías contra las señales de la persona y las ordena: lo que aplica primero. */
export function puertas(e: Entrada): Puerta[] {
  return VIAS.map((via) => ({ via, lectura: via.evaluar(e) })).sort(
    (a, b) => ORDEN[a.lectura.nivel] - ORDEN[b.lectura.nivel],
  )
}

/**
 * La escalera: lo que más vías abriría si cambiara. Nadie se queda sin posibilidades: si hoy no aplica
 * nada, se ven los cambios que abren más puertas, contados por vía.
 */
export function escalera(lista: Puerta[], max = 5): { cambio: string; vias: string[] }[] {
  const por = new Map<string, string[]>()
  for (const { via, lectura } of lista) {
    const c = lectura.cambiaria?.trim()
    if (!c || c === '—' || via.estado === 'cerrada' || via.estado === 'pausada') continue
    // Cambiar de nacionalidad no es un paso que la persona pueda dar: no entra en la escalera.
    if (/nacionalidad|ciudadanía europea/i.test(c)) continue
    por.set(c, [...(por.get(c) ?? []), via.nombre])
  }
  return [...por]
    .map(([cambio, vias]) => ({ cambio, vias }))
    .sort((a, b) => b.vias.length - a.vias.length)
    .slice(0, max)
}

/** El catálogo resumido para la IA: estado, requisitos y fuente de cada vía, sin reglas inventadas. */
export function catalogoComoTexto(): string {
  return VIAS.map(
    (v) =>
      `- ${v.nombre} [${v.estado}; fuente ${v.fuente.verificacion}, ${v.fuente.fecha}, ${v.fuente.url}]: ${v.resumen}${v.requisitos.length ? ` Requisitos: ${v.requisitos.join(' ')}` : ''} Falla cuando: ${v.falla} Valida: ${v.valida}.`,
  ).join('\n')
}
