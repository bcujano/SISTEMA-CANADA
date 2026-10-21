import type { ReactNode } from 'react'
import type { Ronda } from '@/lib/rondas'

/** Lo que cualquier landing necesita para mostrarse: todo viene de datos oficiales ya leídos. */
export type DatosLanding = {
  /** Las tres rondas más recientes; vacío si no se pudieron leer. */
  rondas: Ronda[]
  rondasTotal: number
  /** Fecha de la copia guardada si IRCC no respondió; null si se leyó en vivo. */
  copiaDel: string | null
  cifras: { empleadores: number; avisos: number; meses: number }
}

export type TemaLanding = {
  id: string
  nombre: string
  descripcion: string
  Landing: (props: { datos: DatosLanding }) => ReactNode
}
