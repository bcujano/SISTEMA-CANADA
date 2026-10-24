import { z } from 'zod'
import type { EvidenciaNoc } from '../estrategia/esquema'

/**
 * Lo que devuelve el modelo: variantes del MISMO historial real, cada una orientada a un código NOC.
 * El modelo no escribe cargos, empresas ni fechas (salen de la trayectoria) ni cifras (cada cifra debe
 * estar en el texto de la persona): el código verifica cada frase contra su cita.
 */

const Texto = z.string().trim().min(1)

export const VarianteIA = z.object({
  id: z.string().regex(/^[a-z0-9-]{2,40}$/),
  noc: z.string().regex(/^\d{5}$/),
  /** Título al que apunta la búsqueda de empleo (una ocupación real de esa NOC). */
  titulo_objetivo: Texto.max(100),
  /** Qué parte del historial real se pone al frente en esta variante y por qué es honesto. */
  enfoque: Texto,
  /** Párrafo de presentación en 2-4 frases, SIN cifras. */
  resumen: Texto.max(700),
  puestos: z
    .array(
      z.object({
        puesto_id: z.string(),
        frases: z
          .array(
            z.object({
              /** Frase del currículo, en 1.ª persona implícita, con verbo de acción. */
              texto: Texto.max(300),
              /** Fragmento literal (copiado tal cual) del texto de ese puesto que la respalda. */
              cita: Texto.max(300),
            }),
          )
          .max(6),
      }),
    )
    .max(15),
  /** Habilidades que la persona SÍ declaró: `origen` literal de su texto; `mostrar` en el idioma del currículo. */
  habilidades: z.array(z.object({ origen: Texto.max(60), mostrar: Texto.max(60) })).max(14),
  /** Funciones habituales de esa NOC que la persona no demostró, con el paso honesto para cubrirlas. */
  brechas: z.array(z.object({ funcion: Texto, paso: Texto })).max(6),
})

export const CurriculosIA = z.object({
  variantes: z.array(VarianteIA).min(1).max(8),
  /** Si no se pudieron armar 5 variantes honestas, por qué y qué tendría que agregar la persona. */
  nota_cobertura: z.string().trim().max(900).nullable(),
})
export type VarianteIA = z.infer<typeof VarianteIA>
export type CurriculosIA = z.infer<typeof CurriculosIA>

export type FraseVerificada = { texto: string }
export type PuestoArmado = { puesto_id: string; frases: FraseVerificada[] }

export type Variante = {
  id: string
  noc: string
  evidencia: EvidenciaNoc
  titulo_objetivo: string
  enfoque: string
  resumen: string
  puestos: PuestoArmado[]
  habilidades: string[]
  brechas: { funcion: string; paso: string }[]
  /** Frases que no se pudieron respaldar con el texto de la persona y se quitaron. */
  descartadas: number
}

export type Curriculos = {
  creado_en: string
  variantes: Variante[]
  /** Códigos NOC que el modelo propuso y no existen en la lista oficial. */
  nocs_no_verificados: string[]
  nota_cobertura: string | null
}
