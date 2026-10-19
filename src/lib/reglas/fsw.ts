import { FONDOS_2025_07, FSW_2026_10 } from './datos/fsw-fondos-2026-10'
import { HABILIDADES, type Linea, type NivelEducacion, type NivelesIdioma } from './tipos'

export type PerfilFSW = {
  edad: number
  educacion: NivelEducacion
  niveles_primer_idioma: NivelesIdioma
  niveles_segundo_idioma: NivelesIdioma | null
  /** Años de experiencia calificada (TEER 0–3) continua, en los últimos 10 años. */
  experiencia_calificada_anios: number
  empleo_acordado: boolean
  adaptabilidad: {
    idioma_pareja_clb4: boolean
    estudio_propio_canada: boolean
    estudio_pareja_canada: boolean
    trabajo_propio_canada: boolean
    trabajo_pareja_canada: boolean
    familiar_en_canada: boolean
  }
}

export type ResultadoFSW = {
  total: number
  aprobatorio: number
  elegible: boolean
  lineas: Linea[]
  /** Por qué no es elegible aunque sume puntos (requisitos mínimos). */
  bloqueos: string[]
}

export function calcularFSW(p: PerfilFSW, r = FSW_2026_10): ResultadoFSW {
  const lineas: Linea[] = []
  const bloqueos: string[] = []

  const minimoIdioma = Math.min(...HABILIDADES.map((h) => p.niveles_primer_idioma[h]))
  let idioma = 0
  if (minimoIdioma < 7) {
    bloqueos.push('El primer idioma necesita CLB/NCLC 7 o más en las cuatro habilidades.')
  } else {
    for (const h of HABILIDADES) {
      idioma += r.primer_idioma.find((t) => p.niveles_primer_idioma[h] >= t.desde)?.puntos ?? 0
    }
  }
  const segundo = p.niveles_segundo_idioma
  if (segundo && Math.min(...HABILIDADES.map((h) => segundo[h])) >= r.segundo_idioma.minimo) {
    idioma += r.segundo_idioma.puntos
  }
  lineas.push({ factor: 'Idiomas', puntos: idioma, detalle: '' })

  lineas.push({ factor: 'Educación', puntos: r.educacion[p.educacion], detalle: p.educacion })

  if (p.experiencia_calificada_anios < 1) {
    bloqueos.push('Se necesita al menos 1 año de experiencia calificada continua.')
  }
  const experiencia =
    r.experiencia.find((t) => p.experiencia_calificada_anios >= t.desde)?.puntos ?? 0
  lineas.push({ factor: 'Experiencia', puntos: experiencia, detalle: '' })

  lineas.push({ factor: 'Edad', puntos: r.edad(p.edad), detalle: `${p.edad} años` })

  lineas.push({
    factor: 'Empleo acordado',
    puntos: p.empleo_acordado ? r.empleo_acordado : 0,
    detalle: '',
  })

  const a = r.adaptabilidad
  const suma =
    (p.adaptabilidad.idioma_pareja_clb4 ? a.idioma_pareja : 0) +
    (p.adaptabilidad.estudio_propio_canada ? a.estudio_propio : 0) +
    (p.adaptabilidad.estudio_pareja_canada ? a.estudio_pareja : 0) +
    (p.adaptabilidad.trabajo_propio_canada ? a.trabajo_propio : 0) +
    (p.adaptabilidad.trabajo_pareja_canada ? a.trabajo_pareja : 0) +
    (p.empleo_acordado ? a.empleo_acordado : 0) +
    (p.adaptabilidad.familiar_en_canada ? a.familiar_en_canada : 0)
  lineas.push({
    factor: 'Adaptabilidad',
    puntos: Math.min(a.maximo, suma),
    detalle: `máximo ${a.maximo}`,
  })

  const total = lineas.reduce((s, l) => s + l.puntos, 0)
  if (total < r.aprobatorio) bloqueos.push(`Suma ${total} de ${r.aprobatorio} puntos necesarios.`)
  return { total, aprobatorio: r.aprobatorio, elegible: bloqueos.length === 0, lineas, bloqueos }
}

type TablaFondos = { por_tamano: readonly number[]; adicional: number }

/** Monto de una tabla oficial de fondos según cuántas personas forman la familia. */
export function montoPorTamano(miembros: number, tabla: TablaFondos) {
  const n = Math.max(1, Math.floor(miembros))
  const t = tabla.por_tamano
  const ultimo = t[t.length - 1] ?? 0
  return n <= t.length ? (t[n - 1] ?? 0) : ultimo + (n - t.length) * tabla.adicional
}

/** Fondos que hay que demostrar según cuántas personas forman la familia (incluida la persona). */
export function fondosRequeridos(miembros: number, r = FONDOS_2025_07) {
  return { monto: montoPorTamano(miembros, r), moneda: r.moneda, fuente: r.fuente, version: r.id }
}
