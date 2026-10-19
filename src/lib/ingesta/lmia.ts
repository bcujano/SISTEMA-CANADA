import type { Empleador, OcupacionEmpleador } from './tipos'

/**
 * Convierte las filas de la lista oficial de empleadores con LMIA positivo (ESDC, trimestral)
 * en empleadores únicos. El mismo empleador aparece una vez por ocupación, corriente y
 * trimestre; aquí se juntan para poder ordenarlos y filtrarlos.
 */

export type FilaLmia = {
  provincia: string
  corriente: string
  empleador: string
  direccion: string
  ocupacion: string
  lmias: number
  puestos: number
}

/** Quita espacios de relleno que trae el archivo («Alberta      »). */
const limpio = (t: unknown) =>
  String(t ?? '')
    .replace(/\s+/g, ' ')
    .trim()

/** «Calgary, AB T2P 1A1» → ciudad y código postal. */
export function separarDireccion(direccion: string) {
  const texto = limpio(direccion)
  const [ciudad = '', resto = ''] = texto.split(/,(.*)/s)
  const postal = resto.match(/[A-Z]\d[A-Z]\s?\d[A-Z]\d/i)?.[0]?.toUpperCase() ?? ''
  return { ciudad: limpio(ciudad), postal }
}

/** «62029-Other services supervisors» → código y nombre. */
export function separarOcupacion(ocupacion: string) {
  const m = limpio(ocupacion).match(/^(\d{5})\s*-\s*(.+)$/)
  return m ? { noc: m[1] as string, nombre: m[2] as string } : null
}

const llave = (f: { empleador: string; provincia: string; ciudad: string }) =>
  `${f.empleador.toLowerCase()}|${f.provincia}|${f.ciudad.toLowerCase()}`

const COLUMNAS = {
  provincia: 'Province/Territory',
  corriente: 'Program Stream',
  empleador: 'Employer',
  direccion: 'Address',
  ocupacion: 'Occupation',
  lmias: 'Approved LMIAs',
  puestos: 'Approved Positions',
} as const

type Indices = Record<keyof typeof COLUMNAS, number>

/**
 * Busca la fila de encabezados (el archivo trae un título encima) y ubica cada columna por su
 * nombre, para que un trimestre con columnas en otro orden no desplace los datos.
 */
export function ubicarColumnas(hoja: unknown[][]): { indices: Indices; desde: number } {
  for (const [n, fila] of hoja.slice(0, 10).entries()) {
    const nombres = fila.map((c) => limpio(c))
    const indices = Object.fromEntries(
      Object.entries(COLUMNAS).map(([k, nombre]) => [k, nombres.indexOf(nombre)]),
    ) as Indices
    if (Object.values(indices).every((i) => i >= 0)) return { indices, desde: n + 1 }
  }
  throw new Error('La lista de empleadores con LMIA cambió sus columnas')
}

/** Fila cruda de la hoja (arreglo de celdas) → fila tipada; null si no es una fila de datos. */
export function filaDeCeldas(celdas: unknown[], i: Indices): FilaLmia | null {
  const nombre = limpio(celdas[i.empleador])
  const lmias = celdas[i.lmias]
  const puestos = celdas[i.puestos]
  if (!nombre || typeof lmias !== 'number' || typeof puestos !== 'number') return null
  return {
    provincia: limpio(celdas[i.provincia]),
    corriente: limpio(celdas[i.corriente]),
    empleador: nombre,
    direccion: limpio(celdas[i.direccion]),
    ocupacion: limpio(celdas[i.ocupacion]),
    lmias,
    puestos,
  }
}

export function agruparEmpleadores(trimestres: { etiqueta: string; filas: FilaLmia[] }[]) {
  const mapa = new Map<string, Empleador>()
  const nocs: Record<string, string> = {}

  for (const { etiqueta, filas } of trimestres) {
    for (const f of filas) {
      const { ciudad, postal } = separarDireccion(f.direccion)
      const k = llave({ empleador: f.empleador, provincia: f.provincia, ciudad })
      let e = mapa.get(k)
      if (!e) {
        e = {
          nombre: f.empleador,
          ciudad,
          provincia: f.provincia,
          postal,
          ocupaciones: [],
          corrientes: [],
          trimestres: [],
          lmias: 0,
          puestos: 0,
        }
        mapa.set(k, e)
      }
      if (!e.postal && postal) e.postal = postal
      if (!e.trimestres.includes(etiqueta)) e.trimestres.push(etiqueta)
      if (f.corriente && !e.corrientes.includes(f.corriente)) e.corrientes.push(f.corriente)
      e.lmias += f.lmias
      e.puestos += f.puestos

      const oc = separarOcupacion(f.ocupacion)
      if (oc) {
        nocs[oc.noc] = oc.nombre
        let o: OcupacionEmpleador | undefined = e.ocupaciones.find((x) => x.noc === oc.noc)
        if (!o) {
          o = { noc: oc.noc, lmias: 0, puestos: 0 }
          e.ocupaciones.push(o)
        }
        o.lmias += f.lmias
        o.puestos += f.puestos
      }
    }
  }

  const empleadores = [...mapa.values()].sort(
    (a, b) => b.puestos - a.puestos || a.nombre.localeCompare(b.nombre),
  )
  return { empleadores, nocs }
}
