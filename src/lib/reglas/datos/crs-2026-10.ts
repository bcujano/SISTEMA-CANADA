import type { NivelEducacion, Vigencia } from '../tipos'
import { FUENTE_CRS, FUENTE_SALARIO_ALTO } from './fuentes'
import type { NivelSalario } from './salario-alto-2026-11'

/**
 * Tablas del CRS tal como las publica IRCC (página modificada el 2026-11-03).
 * Cada par es [con pareja acompañante, sin pareja]. Los valores se copiaron de la página
 * oficial; las pruebas de `tests/crs.test.ts` fijan varios de ellos para detectar errores.
 */

type Par = readonly [conPareja: number, sinPareja: number]

/** Edad 17 o menos y 45 o más dan 0; el índice es la edad. */
const EDAD: Record<number, Par> = {
  18: [90, 99],
  19: [95, 105],
  20: [100, 110],
  21: [100, 110],
  22: [100, 110],
  23: [100, 110],
  24: [100, 110],
  25: [100, 110],
  26: [100, 110],
  27: [100, 110],
  28: [100, 110],
  29: [100, 110],
  30: [95, 105],
  31: [90, 99],
  32: [85, 94],
  33: [80, 88],
  34: [75, 83],
  35: [70, 77],
  36: [65, 72],
  37: [60, 66],
  38: [55, 61],
  39: [50, 55],
  40: [45, 50],
  41: [35, 39],
  42: [25, 28],
  43: [15, 17],
  44: [5, 6],
}

const EDUCACION: Record<NivelEducacion, Par> = {
  ninguna: [0, 0],
  secundaria: [28, 30],
  postsecundaria_1: [84, 90],
  postsecundaria_2: [91, 98],
  licenciatura: [112, 120],
  dos_o_mas: [119, 128],
  maestria: [126, 135],
  doctorado: [140, 150],
}

/** Primer idioma oficial, por habilidad, según el nivel CLB (índice = nivel mínimo del tramo). */
const PRIMER_IDIOMA: { desde: number; puntos: Par }[] = [
  { desde: 10, puntos: [32, 34] },
  { desde: 9, puntos: [29, 31] },
  { desde: 8, puntos: [22, 23] },
  { desde: 7, puntos: [16, 17] },
  { desde: 6, puntos: [8, 9] },
  { desde: 4, puntos: [6, 6] },
]

/** Segundo idioma oficial, por habilidad (igual con o sin pareja). */
const SEGUNDO_IDIOMA: { desde: number; puntos: number }[] = [
  { desde: 9, puntos: 6 },
  { desde: 7, puntos: 3 },
  { desde: 5, puntos: 1 },
]

/** Experiencia en Canadá; el índice es años completos (5 o más = 5). */
const EXPERIENCIA_CANADA: Par[] = [
  [0, 0],
  [35, 40],
  [46, 53],
  [56, 64],
  [63, 72],
  [70, 80],
]

const PAREJA_EDUCACION: Record<NivelEducacion, number> = {
  ninguna: 0,
  secundaria: 2,
  postsecundaria_1: 6,
  postsecundaria_2: 7,
  licenciatura: 8,
  dos_o_mas: 9,
  maestria: 10,
  doctorado: 10,
}

const PAREJA_IDIOMA: { desde: number; puntos: number }[] = [
  { desde: 9, puntos: 5 },
  { desde: 7, puntos: 3 },
  { desde: 5, puntos: 1 },
]

const PAREJA_EXPERIENCIA_CANADA = [0, 5, 7, 8, 9, 10]

export const CRS_2026_10 = {
  id: 'crs-2026-11-03',
  vigencia: { desde: '2026-11-03', hasta: null } satisfies Vigencia,
  fuente: FUENTE_CRS,
  fuente_salario: FUENTE_SALARIO_ALTO,
  /**
   * Factor de integración laboral: cuenta la experiencia en Canadá (años más salario alto) o la
   * oferta de empleo de salario alto, lo que sea mayor, nunca las dos.
   */
  integracion: {
    oferta: { '2': 100, '1.5': 70, '1.3': 50 } satisfies Record<NivelSalario, number>,
    experiencia: { '2': 70, '1.5': 40, '1.3': 20 } satisfies Record<NivelSalario, number>,
  },
  edad: EDAD,
  educacion: EDUCACION,
  primer_idioma: PRIMER_IDIOMA,
  segundo_idioma: SEGUNDO_IDIOMA,
  experiencia_canada: EXPERIENCIA_CANADA,
  pareja: {
    educacion: PAREJA_EDUCACION,
    idioma: PAREJA_IDIOMA,
    experiencia_canada: PAREJA_EXPERIENCIA_CANADA,
  },
  maximos: {
    nucleo: [460, 500] as Par,
    segundo_idioma: [22, 24] as Par,
    pareja: 40,
    transferibilidad: 100,
    transferibilidad_grupo: 50,
    adicionales: 600,
  },
  transferibilidad: {
    /** Educación agrupada para transferibilidad: [tramo bajo, tramo alto]. */
    educacion: {
      ninguna: [0, 0],
      secundaria: [0, 0],
      postsecundaria_1: [13, 25],
      postsecundaria_2: [13, 25],
      licenciatura: [13, 25],
      dos_o_mas: [25, 50],
      maestria: [25, 50],
      doctorado: [25, 50],
    } satisfies Record<NivelEducacion, Par>,
    /** Experiencia en el extranjero: 0 años, 1–2 años, 3 o más. */
    experiencia_extranjera: [
      [0, 0],
      [13, 25],
      [25, 50],
    ] as Par[],
    certificado: [25, 50] as Par,
  },
  adicionales: {
    nominacion_provincial: 600,
    hermano_en_canada: 15,
    frances_sin_ingles: 25,
    frances_con_ingles: 50,
    estudios_canada_1_2: 15,
    estudios_canada_3: 30,
  },
} as const

export type ReglasCRS = typeof CRS_2026_10
