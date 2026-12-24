import { CRS_2026_10, type ReglasCRS } from './datos/crs-2026-10'
import { nivelSalarioAlto } from './datos/salario-alto-2026-11'
import {
  HABILIDADES,
  type Linea,
  type NivelEducacion,
  type NivelesIdioma,
  type Resultado,
} from './tipos'

/**
 * Cálculo del Comprehensive Ranking System de Express Entry. Cada punto sale de las tablas
 * oficiales de `datos/`; esta función solo las aplica y deja la cuenta línea por línea para
 * que la persona vea de dónde sale su puntaje.
 */

export type IdiomaOficial = 'ingles' | 'frances'

export type ParejaCRS = {
  educacion: NivelEducacion
  /** Primer idioma oficial de la pareja; sin prueba = todo en 0. */
  idioma: NivelesIdioma
  experiencia_canada_anios: number
}

export type PerfilCRS = {
  edad: number
  /** Solo si la pareja viene a Canadá y no es ciudadana ni residente permanente. */
  pareja: ParejaCRS | null
  educacion: NivelEducacion
  /** Idioma que la persona declara como primero, con sus niveles CLB/NCLC. */
  primer_idioma: IdiomaOficial
  niveles_primer_idioma: NivelesIdioma
  /** Niveles del otro idioma oficial, o null si no tiene prueba. */
  niveles_segundo_idioma: NivelesIdioma | null
  experiencia_canada_anios: number
  experiencia_extranjera_anios: number
  certificado_calificacion: boolean
  nominacion_provincial: boolean
  hermano_en_canada: boolean
  estudios_canada: 'ninguno' | '1_2' | '3_o_mas'
  /** NOC del trabajo en Canadá de 12 meses o más (últimos 10 años), si la persona lo dio. */
  noc_experiencia_canada?: string
  /** NOC del puesto de una oferta de empleo válida para Express Entry. */
  noc_oferta?: string
}

const indicePar = (conPareja: boolean) => (conPareja ? 0 : 1)

function puntosTramo<T>(tramos: readonly { desde: number; puntos: T }[], nivel: number, cero: T) {
  return tramos.find((t) => nivel >= t.desde)?.puntos ?? cero
}

function minimo(niveles: NivelesIdioma) {
  return Math.min(...HABILIDADES.map((h) => niveles[h]))
}

/** Años completos, acotados al último tramo de la tabla. */
function anios(valor: number, maximo: number) {
  return Math.max(0, Math.min(maximo, Math.floor(valor)))
}

function nucleo(p: PerfilCRS, r: ReglasCRS, lineas: Linea[]) {
  const i = indicePar(p.pareja !== null)
  const edad = r.edad[p.edad]?.[i] ?? 0
  lineas.push({ factor: 'Edad', puntos: edad, detalle: `${p.edad} años` })

  const educacion = r.educacion[p.educacion][i]
  lineas.push({ factor: 'Educación', puntos: educacion, detalle: p.educacion })

  let primero = 0
  for (const h of HABILIDADES) {
    primero += puntosTramo(r.primer_idioma, p.niveles_primer_idioma[h], [0, 0] as const)[i]
  }
  lineas.push({
    factor: 'Primer idioma oficial',
    puntos: primero,
    detalle: HABILIDADES.map((h) => `${h} ${p.niveles_primer_idioma[h]}`).join(', '),
  })

  let segundo = 0
  if (p.niveles_segundo_idioma) {
    for (const h of HABILIDADES) {
      segundo += puntosTramo(r.segundo_idioma, p.niveles_segundo_idioma[h], 0)
    }
    segundo = Math.min(segundo, r.maximos.segundo_idioma[i])
  }
  lineas.push({ factor: 'Segundo idioma oficial', puntos: segundo, detalle: '' })

  integracion(p, r, lineas)
}

function integracion(p: PerfilCRS, r: ReglasCRS, lineas: Linea[]) {
  const i = indicePar(p.pareja !== null)
  const aniosCanada = anios(p.experiencia_canada_anios, 5)
  const porAnios = r.experiencia_canada[aniosCanada]?.[i] ?? 0
  const nivelTrabajo = aniosCanada >= 1 ? nivelSalarioAlto(p.noc_experiencia_canada ?? '') : null
  const porSalario = nivelTrabajo ? r.integracion.experiencia[nivelTrabajo] : 0
  const nivelOferta = nivelSalarioAlto(p.noc_oferta ?? '')
  const porOferta = nivelOferta ? r.integracion.oferta[nivelOferta] : 0
  const cuentaOferta = porOferta > porAnios + porSalario

  lineas.push({
    factor: 'Experiencia en Canadá',
    puntos: cuentaOferta ? 0 : porAnios,
    detalle: cuentaOferta ? 'cuenta la oferta, que suma más' : `${aniosCanada} año(s)`,
  })
  if (porSalario > 0 && !cuentaOferta) {
    lineas.push({
      factor: 'Experiencia en Canadá de salario alto',
      puntos: porSalario,
      detalle: `NOC ${p.noc_experiencia_canada}`,
    })
  }
  if (cuentaOferta) {
    lineas.push({
      factor: 'Oferta de empleo de salario alto',
      puntos: porOferta,
      detalle: `NOC ${p.noc_oferta}`,
    })
  }
}

function pareja(p: PerfilCRS, r: ReglasCRS, lineas: Linea[]) {
  if (!p.pareja) return
  const educacion = r.pareja.educacion[p.pareja.educacion]
  let idioma = 0
  for (const h of HABILIDADES) idioma += puntosTramo(r.pareja.idioma, p.pareja.idioma[h], 0)
  const experiencia = r.pareja.experiencia_canada[anios(p.pareja.experiencia_canada_anios, 5)] ?? 0
  lineas.push({ factor: 'Pareja: educación', puntos: educacion, detalle: p.pareja.educacion })
  lineas.push({ factor: 'Pareja: idioma', puntos: idioma, detalle: '' })
  lineas.push({ factor: 'Pareja: experiencia en Canadá', puntos: experiencia, detalle: '' })
}

/** 0 = no aplica, 1 = tramo bajo, 2 = tramo alto (según las condiciones de cada combinación). */
type Tramo = 0 | 1 | 2

function tramoIdioma(niveles: NivelesIdioma, bajo: number, alto: number): Tramo {
  const m = minimo(niveles)
  if (m >= alto) return 2
  if (m >= bajo) return 1
  return 0
}

function tramoCanada(anios: number): Tramo {
  if (anios >= 2) return 2
  if (anios >= 1) return 1
  return 0
}

const elegir = (par: readonly [number, number], tramo: Tramo) =>
  tramo === 0 ? 0 : (par[tramo - 1] ?? 0)

function transferibilidad(p: PerfilCRS, r: ReglasCRS, lineas: Linea[]) {
  const t = r.transferibilidad
  const idioma = tramoIdioma(p.niveles_primer_idioma, 7, 9)
  const canada = tramoCanada(p.experiencia_canada_anios)
  const extranjera = Math.min(
    2,
    p.experiencia_extranjera_anios >= 3 ? 2 : p.experiencia_extranjera_anios >= 1 ? 1 : 0,
  )
  const parExtranjera = t.experiencia_extranjera[extranjera] ?? [0, 0]

  const educacion = Math.min(
    r.maximos.transferibilidad_grupo,
    elegir(t.educacion[p.educacion], idioma) + elegir(t.educacion[p.educacion], canada),
  )
  const experiencia = Math.min(
    r.maximos.transferibilidad_grupo,
    elegir(parExtranjera, idioma) + elegir(parExtranjera, canada),
  )
  const certificado = p.certificado_calificacion
    ? elegir(t.certificado, tramoIdioma(p.niveles_primer_idioma, 5, 7))
    : 0

  const total = Math.min(r.maximos.transferibilidad, educacion + experiencia + certificado)
  lineas.push({ factor: 'Transferibilidad: educación', puntos: educacion, detalle: '' })
  lineas.push({
    factor: 'Transferibilidad: experiencia extranjera',
    puntos: experiencia,
    detalle: '',
  })
  lineas.push({
    factor: 'Transferibilidad: certificado de oficio',
    puntos: certificado,
    detalle: '',
  })
  if (total < educacion + experiencia + certificado) {
    lineas.push({
      factor: 'Tope de transferibilidad',
      puntos: total - (educacion + experiencia + certificado),
      detalle: `máximo ${r.maximos.transferibilidad}`,
    })
  }
}

function nivelesDe(p: PerfilCRS, idioma: IdiomaOficial) {
  return p.primer_idioma === idioma ? p.niveles_primer_idioma : p.niveles_segundo_idioma
}

function adicionales(p: PerfilCRS, r: ReglasCRS, lineas: Linea[]) {
  const a = r.adicionales
  const partes: Linea[] = []
  if (p.nominacion_provincial) {
    partes.push({ factor: 'Nominación provincial', puntos: a.nominacion_provincial, detalle: '' })
  }
  if (p.hermano_en_canada) {
    partes.push({ factor: 'Hermano o hermana en Canadá', puntos: a.hermano_en_canada, detalle: '' })
  }
  const frances = nivelesDe(p, 'frances')
  if (frances && minimo(frances) >= 7) {
    const ingles = nivelesDe(p, 'ingles')
    const conIngles = ingles !== null && minimo(ingles) >= 5
    partes.push({
      factor: 'Francés',
      puntos: conIngles ? a.frances_con_ingles : a.frances_sin_ingles,
      detalle: conIngles ? 'NCLC 7+ y CLB 5+ en inglés' : 'NCLC 7+ con inglés CLB 4 o menos',
    })
  }
  if (p.estudios_canada !== 'ninguno') {
    partes.push({
      factor: 'Estudios en Canadá',
      puntos: p.estudios_canada === '3_o_mas' ? a.estudios_canada_3 : a.estudios_canada_1_2,
      detalle: p.estudios_canada === '3_o_mas' ? '3 años o más' : '1 o 2 años',
    })
  }
  const suma = partes.reduce((s, l) => s + l.puntos, 0)
  lineas.push(...partes)
  if (suma > r.maximos.adicionales) {
    lineas.push({
      factor: 'Tope de puntos adicionales',
      puntos: r.maximos.adicionales - suma,
      detalle: `máximo ${r.maximos.adicionales}`,
    })
  }
}

export function calcularCRS(perfil: PerfilCRS, reglas: ReglasCRS = CRS_2026_10): Resultado {
  const lineas: Linea[] = []
  nucleo(perfil, reglas, lineas)
  pareja(perfil, reglas, lineas)
  transferibilidad(perfil, reglas, lineas)
  adicionales(perfil, reglas, lineas)
  return {
    total: lineas.reduce((s, l) => s + l.puntos, 0),
    lineas,
    fuentes: [reglas.fuente, reglas.fuente_salario],
    version_reglas: reglas.id,
  }
}
