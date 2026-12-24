import type { Empleador } from './ingesta/tipos'

/**
 * Lista de prospección: los empleadores que la persona decidió contactar y en qué etapa va
 * cada uno. Funciones puras; la pantalla las guarda por ahora en el navegador.
 */

export const ETAPAS = [
  { id: 'por_contactar', texto: 'Por contactar' },
  { id: 'contactado', texto: 'Contactado' },
  { id: 'respondio', texto: 'Respondió' },
  { id: 'entrevista', texto: 'Entrevista' },
  { id: 'oferta', texto: 'Oferta' },
  { id: 'descartado', texto: 'Descartado' },
] as const

export type Etapa = (typeof ETAPAS)[number]['id']

export type Prospecto = {
  id: string
  nombre: string
  ciudad: string
  provincia: string
  etapa: Etapa
  nota: string
  /** Última vez que cambió (AAAA-MM-DD). */
  actualizado: string
  /** Todos los días en que la persona lo movió; la garantía cuenta días distintos. */
  dias?: string[]
  /** Primer día en que pasó a contactado o más allá. */
  contactado_en?: string
}

export const idEmpleador = (e: Pick<Empleador, 'nombre' | 'provincia' | 'ciudad'>) =>
  `${e.nombre}|${e.provincia}|${e.ciudad}`.toLowerCase()

export function agregar(lista: Prospecto[], e: Empleador, hoy: string): Prospecto[] {
  const id = idEmpleador(e)
  if (lista.some((p) => p.id === id)) return lista
  const nuevo: Prospecto = {
    id,
    nombre: e.nombre,
    ciudad: e.ciudad,
    provincia: e.provincia,
    etapa: 'por_contactar',
    nota: '',
    actualizado: hoy,
    dias: [hoy],
  }
  return [nuevo, ...lista]
}

export function actualizar(
  lista: Prospecto[],
  id: string,
  cambios: Partial<Pick<Prospecto, 'etapa' | 'nota'>>,
  hoy: string,
): Prospecto[] {
  return lista.map((p) => {
    if (p.id !== id) return p
    const nuevo: Prospecto = {
      ...p,
      ...cambios,
      actualizado: hoy,
      dias: [...new Set([...diasDe(p), hoy])],
    }
    if (fueContactado(nuevo)) nuevo.contactado_en = p.contactado_en ?? hoy
    return nuevo
  })
}

/** Los días con movimiento; lo guardado antes del historial solo conserva el último. */
export const diasDe = (p: Prospecto) => p.dias ?? [p.actualizado]

export const fueContactado = (p: Pick<Prospecto, 'etapa'>) =>
  p.etapa !== 'por_contactar' && p.etapa !== 'descartado'

export const quitar = (lista: Prospecto[], id: string) => lista.filter((p) => p.id !== id)

const celda = (t: string) => `"${t.replace(/"/g, '""')}"`

/** CSV para abrir en Excel o Google Sheets. */
export function aCsv(lista: Prospecto[]) {
  const etapa = (id: Etapa) => ETAPAS.find((e) => e.id === id)?.texto ?? id
  const filas = lista.map((p) =>
    [p.nombre, p.ciudad, p.provincia, etapa(p.etapa), p.nota, p.actualizado].map(celda).join(','),
  )
  return ['Empleador,Ciudad,Provincia,Etapa,Nota,Actualizado', ...filas].join('\n')
}

const ETAPAS_VALIDAS = new Set<string>(ETAPAS.map((e) => e.id))

const esProspecto = (p: unknown): p is Prospecto =>
  typeof p === 'object' &&
  p !== null &&
  'id' in p &&
  typeof p.id === 'string' &&
  'nombre' in p &&
  typeof p.nombre === 'string' &&
  'etapa' in p &&
  typeof p.etapa === 'string' &&
  ETAPAS_VALIDAS.has(p.etapa)

/** Lo guardado (en el dispositivo o en la cuenta) si es una lista válida; si no, null. */
export const leerProspectos = (v: unknown): Prospecto[] | null =>
  Array.isArray(v) && v.every(esProspecto) ? v : null
