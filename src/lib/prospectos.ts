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
  }
  return [nuevo, ...lista]
}

export function actualizar(
  lista: Prospecto[],
  id: string,
  cambios: Partial<Pick<Prospecto, 'etapa' | 'nota'>>,
  hoy: string,
): Prospecto[] {
  return lista.map((p) => (p.id === id ? { ...p, ...cambios, actualizado: hoy } : p))
}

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

/** Valida lo que viene del navegador antes de usarlo: un dato viejo o dañado se descarta. */
export function leerGuardado(texto: string | null): Prospecto[] {
  if (!texto) return []
  try {
    const datos: unknown = JSON.parse(texto)
    if (!Array.isArray(datos)) return []
    const etapas = new Set<string>(ETAPAS.map((e) => e.id))
    return datos.filter(
      (p): p is Prospecto =>
        typeof p === 'object' &&
        p !== null &&
        typeof p.id === 'string' &&
        typeof p.nombre === 'string' &&
        typeof p.etapa === 'string' &&
        etapas.has(p.etapa),
    )
  } catch {
    return []
  }
}

export const esProspectos = (v: unknown): v is Prospecto[] =>
  Array.isArray(v) && leerGuardado(JSON.stringify(v)).length === v.length
