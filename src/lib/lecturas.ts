import type { ReactNode } from 'react'

/** Una interpretación calculada de un resultado: qué decisión sale del dato y de dónde viene. */
export type Lectura = {
  titulo: string
  texto: ReactNode
  /** De dónde sale el cálculo (siempre visible para que la persona confíe). */
  fuente: string
  tono: 'alerta' | 'oportunidad' | 'dato'
}
