import type { Entrada } from './senales'

export type Grupo =
  | 'residencia'
  | 'trabajo'
  | 'tratado'
  | 'estudio'
  | 'familia'
  | 'proteccion'
  | 'humanitaria'
  | 'recurso'

export const NOMBRE_GRUPO: Record<Grupo, string> = {
  residencia: 'Residencia permanente',
  trabajo: 'Trabajo temporal',
  tratado: 'Tratados comerciales',
  estudio: 'Estudio',
  familia: 'Familia y ciudadanía',
  proteccion: 'Asilo y refugio',
  humanitaria: 'Humanitarias y especiales',
  recurso: 'Recursos y segundas oportunidades',
}

/** abierta = recibe solicitudes; limitada = con topes, sorteos o restricciones; pausada/cerrada = no recibe. */
export type Estado = 'abierta' | 'limitada' | 'pausada' | 'cerrada' | 'temporal'
export type Verificacion = 'oficial' | 'prensa' | 'sin_verificar'

export type Nivel = 'aplica' | 'posible' | 'falta_dato' | 'no_hoy'
export type Lectura = { nivel: Nivel; porque: string; cambiaria?: string }

export type Via = {
  id: string
  nombre: string
  grupo: Grupo
  estado: Estado
  /** Qué es, en una o dos frases. */
  resumen: string
  /** Requisitos clave tal como los da la fuente (con su vigencia). */
  requisitos: string[]
  /** Lo que la hace fallar en la práctica. */
  falla: string
  /** Quién debe validarla antes de dar un paso. */
  valida: string
  fuente: { url: string; fecha: string; verificacion: Verificacion }
  evaluar: (e: Entrada) => Lectura
}

export const FECHA_REVISION = '2026-10-24'
