import { type Empleador, teerDeNoc } from './ingesta/tipos'

/** Filtros de la prospección de empleadores. Todo se calcula sobre la lista oficial de LMIA. */
export type Filtros = {
  texto: string
  provincia: string
  ciudad: string
  corriente: string
  /** Ocupaciones (códigos NOC 2021) de la persona; vacío = todas. */
  nocs: string[]
  teer: string
  /** Mínimo de trimestres distintos en que el empleador recibió LMIA. */
  minTrimestres: number
  orden: 'relevancia' | 'puestos' | 'recurrencia' | 'nombre'
}

export const FILTROS_INICIALES: Filtros = {
  texto: '',
  provincia: '',
  ciudad: '',
  corriente: '',
  nocs: [],
  teer: '',
  minTrimestres: 1,
  orden: 'relevancia',
}

const sinTildes = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export type Resultado = {
  empleador: Empleador
  /** Puestos aprobados en las ocupaciones de la persona (o en todas si no eligió). */
  puestosRelevantes: number
}

export function filtrarEmpleadores(lista: Empleador[], f: Filtros): Resultado[] {
  const texto = sinTildes(f.texto).trim()
  const ciudad = sinTildes(f.ciudad).trim()
  const teer = f.teer === '' ? null : Number(f.teer)

  const salida: Resultado[] = []
  for (const e of lista) {
    if (f.provincia && e.provincia !== f.provincia) continue
    if (f.corriente && !e.corrientes.includes(f.corriente)) continue
    if (e.trimestres.length < f.minTrimestres) continue
    if (texto && !sinTildes(e.nombre).includes(texto)) continue
    if (ciudad && !sinTildes(e.ciudad).includes(ciudad)) continue

    let relevantes = 0
    for (const o of e.ocupaciones) {
      if (f.nocs.length > 0 && !f.nocs.includes(o.noc)) continue
      if (teer !== null && teerDeNoc(o.noc) !== teer) continue
      relevantes += o.puestos
    }
    const filtraOcupacion = f.nocs.length > 0 || teer !== null
    if (filtraOcupacion && relevantes === 0) continue
    salida.push({ empleador: e, puestosRelevantes: filtraOcupacion ? relevantes : e.puestos })
  }

  const comparar: Record<Filtros['orden'], (a: Resultado, b: Resultado) => number> = {
    relevancia: (a, b) =>
      b.puestosRelevantes - a.puestosRelevantes ||
      b.empleador.trimestres.length - a.empleador.trimestres.length,
    puestos: (a, b) => b.empleador.puestos - a.empleador.puestos,
    recurrencia: (a, b) =>
      b.empleador.trimestres.length - a.empleador.trimestres.length ||
      b.puestosRelevantes - a.puestosRelevantes,
    nombre: (a, b) => a.empleador.nombre.localeCompare(b.empleador.nombre),
  }
  return salida.sort(comparar[f.orden])
}

/** Opciones distintas de un campo, ordenadas por cuántos empleadores las tienen. */
export function opcionesDe(lista: Empleador[], campo: 'provincia' | 'corriente') {
  const cuenta = new Map<string, number>()
  for (const e of lista) {
    for (const v of campo === 'provincia' ? [e.provincia] : e.corrientes) {
      if (v) cuenta.set(v, (cuenta.get(v) ?? 0) + 1)
    }
  }
  return [...cuenta.entries()].sort((a, b) => b[1] - a[1])
}
