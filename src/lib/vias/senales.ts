import { z } from 'zod'

/**
 * Señales de «Todas tus puertas»: preguntas cortas que el perfil de puntos no hace y que abren o cierran
 * vías (nacionalidad, familia, tratados, protección). Ninguna se supone: «no sé» o vacío = falta el dato.
 */

export const PAISES = {
  mx: 'México',
  co: 'Colombia',
  ve: 'Venezuela',
  ec: 'Ecuador',
  pe: 'Perú',
  cl: 'Chile',
  ar: 'Argentina',
  bo: 'Bolivia',
  uy: 'Uruguay',
  py: 'Paraguay',
  br: 'Brasil',
  cr: 'Costa Rica',
  pa: 'Panamá',
  ni: 'Nicaragua',
  hn: 'Honduras',
  sv: 'El Salvador',
  gt: 'Guatemala',
  cu: 'Cuba',
  do: 'República Dominicana',
  ht: 'Haití',
  pr: 'Puerto Rico (EE. UU.)',
  es: 'España (u otro país de la UE)',
  otro: 'Otro país',
} as const
export type Pais = keyof typeof PAISES

const SiNo = z.enum(['si', 'no', 'no_se', ''])
export type SiNo = z.infer<typeof SiNo>
const Nivel = z.enum(['ninguno', 'basico', 'intermedio', 'avanzado', ''])

export const Senales = z.object({
  nacionalidades: z.array(z.enum(Object.keys(PAISES) as [Pais, ...Pais[]])).max(4),
  en_canada: z.enum(['no', 'visitante', 'estudiante', 'trabajador', 'asilo', 'sin_estatus', '']),
  frances: Nivel,
  ingles: Nivel,
  area: z.enum([
    'salud',
    'stem',
    'oficios',
    'educacion',
    'transporte',
    'agricultura',
    'cuidado',
    'negocios',
    'otra',
    '',
  ]),
  universitario: SiNo,
  estudia_hoy: SiNo,
  oferta_empleo: SiNo,
  multinacional: SiNo,
  dinero: z.enum(['poco', 'medio', 'suficiente', '']),
  pareja_canadiense: SiNo,
  ascendencia_canadiense: SiNo,
  familia_canadiense: SiNo,
  temor_regresar: z.enum(['si', 'no', 'reservado', '']),
  abuso_en_canada: z.enum(['si', 'no', 'reservado', '']),
  antecedentes: z.enum(['ninguno', 'negativa', 'penales', 'tergiversacion', '']),
})
export type Senales = z.infer<typeof Senales>

export const SENALES_INICIALES: Senales = {
  nacionalidades: [],
  en_canada: '',
  frances: '',
  ingles: '',
  area: '',
  universitario: '',
  estudia_hoy: '',
  oferta_empleo: '',
  multinacional: '',
  dinero: '',
  pareja_canadiense: '',
  ascendencia_canadiense: '',
  familia_canadiense: '',
  temor_regresar: '',
  abuso_en_canada: '',
  antecedentes: '',
}

export function leerSenales(v: unknown): Senales | null {
  const r = Senales.safeParse(v)
  return r.success ? r.data : null
}

/** La edad sale del perfil de puntos si existe; aquí solo se usa para el rango de IEC. */
export type Entrada = Senales & { edad: number | null }
