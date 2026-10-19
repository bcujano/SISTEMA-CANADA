import type { DemandaOcupacion, ResumenSalario } from './tipos'

/**
 * Agrega los avisos del Job Bank (datos abiertos mensuales, TSV en UTF-16). El archivo oficial
 * no trae el nombre del empleador: sirve para medir la demanda por ocupación, provincia y
 * ciudad, y los salarios publicados. Los empleadores salen de la lista de LMIA.
 */

export type Aviso = {
  noc: string
  nombre: string
  provincia: string
  ciudad: string
  vacantes: number
  tiempo_completo: boolean
  /** Salario por hora mínimo y máximo; null si el aviso paga por año u otra base. */
  hora: [number, number] | null
}

const NA = (t: string | undefined) => (t === undefined || t === 'NA' || t === '*No data' ? '' : t)

const numero = (t: string | undefined) => {
  const n = Number(NA(t))
  return Number.isFinite(n) ? n : null
}

/** Lee el TSV completo; devuelve los avisos con ocupación NOC 2021 válida. */
export function leerAvisos(texto: string): Aviso[] {
  const lineas = texto.split(/\r?\n/)
  const cabecera = (lineas[0] ?? '').split('\t').map((c) => c.replace(/^"|"$/g, '').trim())
  const col = (nombre: string) => cabecera.indexOf(nombre)
  const idx = {
    noc: col('NOC21 Code'),
    nombre: col('NOC21 Code Name'),
    prov: col('Province/Territory'),
    ciudad: col('City'),
    vacantes: col('Vacancy Count'),
    tipo: col('Employment Type'),
    por: col('Salary Per'),
    min: col('Salary Minimum'),
    max: col('Salary Maximum'),
  }
  if (Object.values(idx).some((i) => i < 0)) throw new Error('El Job Bank cambió sus columnas')

  const avisos: Aviso[] = []
  for (const linea of lineas.slice(1)) {
    if (!linea) continue
    const c = linea.split('\t')
    const noc = NA(c[idx.noc])
    if (!/^\d{5}$/.test(noc)) continue
    const min = numero(c[idx.min])
    const max = numero(c[idx.max])
    const porHora = NA(c[idx.por]) === 'Hour' && min !== null && min > 0
    avisos.push({
      noc,
      nombre: NA(c[idx.nombre]),
      provincia: NA(c[idx.prov]),
      ciudad: NA(c[idx.ciudad]),
      vacantes: Math.max(1, numero(c[idx.vacantes]) ?? 1),
      tiempo_completo: NA(c[idx.tipo]) === 'Full time',
      hora: porHora
        ? [min as number, max !== null && max >= (min as number) ? max : (min as number)]
        : null,
    })
  }
  return avisos
}

export function percentil(ordenado: number[], p: number) {
  if (ordenado.length === 0) return 0
  const pos = (ordenado.length - 1) * p
  const base = Math.floor(pos)
  const sig = ordenado[base + 1] ?? ordenado[base] ?? 0
  return (ordenado[base] ?? 0) + (pos - base) * (sig - (ordenado[base] ?? 0))
}

const redondear = (n: number) => Math.round(n * 100) / 100

export function resumenSalario(horas: number[]): ResumenSalario | null {
  if (horas.length < 5) return null
  const o = [...horas].sort((a, b) => a - b)
  return {
    n: o.length,
    p25: redondear(percentil(o, 0.25)),
    mediana: redondear(percentil(o, 0.5)),
    p75: redondear(percentil(o, 0.75)),
  }
}

/**
 * `meses` va del más antiguo al más reciente. Los detalles (provincias, ciudades, salarios) son
 * del último mes; la serie cuenta los avisos de cada mes.
 */
export function agregarDemanda(porMes: { mes: string; avisos: Aviso[] }[]) {
  const ultimo = porMes[porMes.length - 1]
  const ocupaciones: Record<string, DemandaOcupacion> = {}
  const salarios: Record<string, number[]> = {}
  const ciudades: Record<
    string,
    Map<string, { ciudad: string; provincia: string; avisos: number }>
  > = {}

  for (const [i, { avisos }] of porMes.entries()) {
    for (const a of avisos) {
      let o = ocupaciones[a.noc]
      if (!o) {
        o = {
          nombre: a.nombre,
          avisos: 0,
          vacantes: 0,
          serie: porMes.map(() => 0),
          por_provincia: {},
          ciudades: [],
          salario_hora: null,
          tiempo_completo: 0,
        }
        ocupaciones[a.noc] = o
      }
      o.serie[i] = (o.serie[i] ?? 0) + 1
      if (i !== porMes.length - 1) continue

      o.avisos += 1
      o.vacantes += a.vacantes
      if (a.tiempo_completo) o.tiempo_completo += 1
      const prov = a.provincia || 'Sin dato'
      const p = o.por_provincia[prov] ?? { avisos: 0, vacantes: 0 }
      p.avisos += 1
      p.vacantes += a.vacantes
      o.por_provincia[prov] = p
      if (a.ciudad) {
        let m = ciudades[a.noc]
        if (!m) {
          m = new Map()
          ciudades[a.noc] = m
        }
        const k = `${a.ciudad}|${prov}`
        const c = m.get(k) ?? { ciudad: a.ciudad, provincia: prov, avisos: 0 }
        c.avisos += 1
        m.set(k, c)
      }
      if (a.hora) {
        const lista = salarios[a.noc] ?? []
        lista.push((a.hora[0] + a.hora[1]) / 2)
        salarios[a.noc] = lista
      }
    }
  }

  for (const [noc, o] of Object.entries(ocupaciones)) {
    o.ciudades = [...(ciudades[noc]?.values() ?? [])]
      .sort((a, b) => b.avisos - a.avisos)
      .slice(0, 12)
    o.salario_hora = resumenSalario(salarios[noc] ?? [])
  }
  // Una ocupación sin avisos en el último mes no aporta a la demanda actual.
  for (const [noc, o] of Object.entries(ocupaciones)) if (o.avisos === 0) delete ocupaciones[noc]
  return { ocupaciones, total_avisos: ultimo?.avisos.length ?? 0 }
}
