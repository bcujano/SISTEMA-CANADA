import type { NivelEducacion } from '../tipos'
import { FUENTE_FONDOS, FUENTE_FSW, FUENTE_FSW_EDUCACION } from './fuentes'

/** Grilla de 100 puntos del Federal Skilled Worker Program (página de IRCC del 2026-10-16). */
export const FSW_2026_10 = {
  id: 'fsw-2026-10-16',
  fuentes: [FUENTE_FSW, FUENTE_FSW_EDUCACION],
  aprobatorio: 67,
  /** Puntos por habilidad del primer idioma; por debajo de CLB 7 no es elegible. */
  primer_idioma: [
    { desde: 9, puntos: 6 },
    { desde: 8, puntos: 5 },
    { desde: 7, puntos: 4 },
  ],
  /** Segundo idioma: 4 puntos con CLB 5 o más en las cuatro habilidades. */
  segundo_idioma: { minimo: 5, puntos: 4 },
  educacion: {
    ninguna: 0,
    secundaria: 5,
    postsecundaria_1: 15,
    postsecundaria_2: 19,
    licenciatura: 21,
    dos_o_mas: 22,
    maestria: 23,
    doctorado: 25,
  } satisfies Record<NivelEducacion, number>,
  /** Experiencia calificada: 1 año = 9, 2–3 = 11, 4–5 = 13, 6 o más = 15. */
  experiencia: [
    { desde: 6, puntos: 15 },
    { desde: 4, puntos: 13 },
    { desde: 2, puntos: 11 },
    { desde: 1, puntos: 9 },
  ],
  /** Edad: 18 a 35 = 12; luego baja de a uno hasta 47 = 0. */
  edad: (edad: number) => {
    if (edad < 18) return 0
    if (edad <= 35) return 12
    return Math.max(0, 12 - (edad - 35))
  },
  empleo_acordado: 10,
  adaptabilidad: {
    maximo: 10,
    idioma_pareja: 5,
    estudio_propio: 5,
    estudio_pareja: 5,
    trabajo_propio: 10,
    trabajo_pareja: 5,
    empleo_acordado: 5,
    familiar_en_canada: 5,
  },
} as const

/**
 * Prueba de fondos para FSW y FST. La página dice «Updated July 7, 2025» y que se actualiza
 * cada año: al publicarse la tabla nueva se agrega otra versión con su vigencia.
 */
export const FONDOS_2025_07 = {
  id: 'fondos-2025-07-07',
  fuente: FUENTE_FONDOS,
  vigencia: { desde: '2025-07-07', hasta: null },
  moneda: 'CAD',
  por_tamano: [15263, 19001, 23360, 28362, 32168, 36280, 40392],
  adicional: 4112,
} as const
