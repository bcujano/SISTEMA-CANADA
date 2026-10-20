import { z } from 'zod'

/**
 * Forma de la estrategia que devuelve el modelo. El modelo propone rutas, pasos y tablero; los
 * números (empleadores, avisos, salarios) NO los escribe: los pone el código en `evidencia`,
 * leídos de los datos oficiales, para cada código NOC que el modelo cite.
 */

export const Viabilidad = z.enum(['alta', 'media', 'baja', 'ninguna'])

const Texto = z.string().trim().min(1)

export const RutaIA = z.object({
  id: z.string().regex(/^[a-z0-9-]{2,40}$/),
  nombre: Texto,
  tipo: z.enum([
    'residencia',
    'trabajo',
    'emprendimiento',
    'humanitaria',
    'familia',
    'visita',
    'otra',
  ]),
  viabilidad: Viabilidad,
  por_que: Texto,
  /** Códigos NOC 2021 de 5 dígitos que apoyan la ruta; el código los valida contra la lista oficial. */
  nocs: z.array(z.string().regex(/^\d{5}$/)).max(6),
  primer_paso: Texto,
  pasos: z.array(Texto).max(10),
  riesgos: z.array(Texto).max(6),
  /** Quién debe validarlo (RCIC, abogado, la provincia, la organización designada…). */
  valida: Texto,
  /** Lo que se afirma de memoria y hay que confirmar en la fuente oficial, con dónde mirar. */
  por_verificar: z.array(Texto).max(8),
})

export const EstrategiaIA = z.object({
  resumen: Texto,
  lectura: z.object({
    fortalezas: z.array(Texto).max(10),
    vacios: z.array(Texto).max(10),
    /** Datos que la persona dio y que conviene comprobar antes de usarlos (p. ej. el estado de un tratado). */
    por_comprobar: z.array(Texto).max(10),
    /** Cosas que NO deben presentarse así (exagerar, ocultar) y la forma honesta de hacerlo. */
    cuidado_con: z.array(Texto).max(8),
  }),
  rutas: z.array(RutaIA).min(1).max(8),
  tablero: z
    .array(
      z.object({
        fase: Texto,
        cuando: Texto,
        tareas: z
          .array(z.object({ titulo: Texto, detalle: Texto, ruta_id: z.string().nullable() }))
          .max(10),
      }),
    )
    .max(6),
  documentos: z.array(Texto).max(10),
  puertas_raras: z.array(z.object({ idea: Texto, viabilidad: Viabilidad, por_que: Texto })).max(6),
  /** Solo si, tras revisar todo, no hay ninguna posibilidad realista. */
  sin_camino: z.object({ razon: Texto, que_cambiaria: z.array(Texto).max(6) }).nullable(),
  preguntas: z.array(Texto).max(8),
})

export type EstrategiaIA = z.infer<typeof EstrategiaIA>
export type RutaEstrategia = EstrategiaIA['rutas'][number]

/** Lo que el código calcula de los datos oficiales para un código NOC. */
export type EvidenciaNoc = {
  noc: string
  nombre: string
  teer: number | null
  empleadores: number
  puestos: number
  provincias: { provincia: string; empleadores: number }[]
  avisos: number | null
  salario_hora_mediana: number | null
}

export type RutaConEvidencia = RutaEstrategia & {
  evidencia: EvidenciaNoc[]
  /** Códigos que el modelo citó y no existen en la lista oficial: se muestran como no verificados. */
  nocs_no_verificados: string[]
}

export type Estrategia = Omit<EstrategiaIA, 'rutas'> & { rutas: RutaConEvidencia[] }

/** Lo guardado en la base si tiene la forma de una estrategia; si no, null (nunca se asume). */
export const esEstrategia = (v: unknown): v is Estrategia =>
  typeof v === 'object' &&
  v !== null &&
  'resumen' in v &&
  typeof v.resumen === 'string' &&
  'rutas' in v &&
  Array.isArray(v.rutas)
