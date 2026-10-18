import type { Habilidad } from '../tipos'
import { FUENTE_IDIOMAS } from './fuentes'

/**
 * Equivalencias oficiales de cada prueba a CLB (inglés) o NCLC (francés), página de IRCC
 * modificada el 2026-10-16. Por habilidad: la nota mínima para alcanzar cada nivel, de mayor a
 * menor. Una nota por debajo del último umbral da nivel 0 (menos de 4).
 */

export type Prueba = 'ielts_general' | 'celpip_general' | 'pte_core' | 'tef_canada' | 'tcf_canada'

type Umbrales = { nivel: number; minimo: number }[]

const tabla = (por: Record<Habilidad, number[]>, niveles: number[]) =>
  Object.fromEntries(
    Object.entries(por).map(([h, minimos]) => [
      h,
      minimos.map((minimo, i) => ({ nivel: niveles[i] ?? 0, minimo })),
    ]),
  ) as Record<Habilidad, Umbrales>

const DE_10_A_4 = [10, 9, 8, 7, 6, 5, 4]

export const PRUEBAS: Record<
  Prueba,
  { nombre: string; idioma: 'ingles' | 'frances'; umbrales: Record<Habilidad, Umbrales> }
> = {
  ielts_general: {
    nombre: 'IELTS General Training',
    idioma: 'ingles',
    umbrales: tabla(
      {
        habla: [7.5, 7, 6.5, 6, 5.5, 5, 4],
        escucha: [8.5, 8, 7.5, 6, 5.5, 5, 4.5],
        lectura: [8, 7, 6.5, 6, 5, 4, 3.5],
        escritura: [7.5, 7, 6.5, 6, 5.5, 5, 4],
      },
      DE_10_A_4,
    ),
  },
  celpip_general: {
    nombre: 'CELPIP-General',
    idioma: 'ingles',
    // En CELPIP la nota de cada habilidad es el nivel CLB (10, 11 y 12 cuentan como 10+).
    umbrales: tabla(
      {
        habla: [10, 9, 8, 7, 6, 5, 4],
        escucha: [10, 9, 8, 7, 6, 5, 4],
        lectura: [10, 9, 8, 7, 6, 5, 4],
        escritura: [10, 9, 8, 7, 6, 5, 4],
      },
      DE_10_A_4,
    ),
  },
  pte_core: {
    nombre: 'PTE Core',
    idioma: 'ingles',
    umbrales: tabla(
      {
        habla: [89, 84, 76, 68, 59, 51, 42],
        escucha: [89, 82, 71, 60, 50, 39, 28],
        lectura: [88, 78, 69, 60, 51, 42, 33],
        escritura: [90, 88, 79, 69, 60, 51, 41],
      },
      DE_10_A_4,
    ),
  },
  tef_canada: {
    nombre: 'TEF Canada (équivalence ancien score)',
    idioma: 'frances',
    umbrales: tabla(
      {
        habla: [393, 371, 349, 310, 271, 226, 181],
        escucha: [316, 298, 280, 249, 217, 181, 145],
        lectura: [263, 248, 233, 207, 181, 151, 121],
        escritura: [393, 371, 349, 310, 271, 226, 181],
      },
      DE_10_A_4,
    ),
  },
  tcf_canada: {
    nombre: 'TCF Canada',
    idioma: 'frances',
    umbrales: tabla(
      {
        habla: [16, 14, 12, 10, 7, 6, 4],
        escucha: [549, 523, 503, 458, 398, 369, 331],
        lectura: [549, 524, 499, 453, 406, 375, 342],
        escritura: [16, 14, 12, 10, 7, 6, 4],
      },
      DE_10_A_4,
    ),
  },
}

export const IDIOMAS_FUENTE = FUENTE_IDIOMAS
