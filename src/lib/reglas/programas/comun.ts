import { miles } from '../../formato'
import type { Teer } from '../datos/programas-2026-10'
import { fondosRequeridos, montoPorTamano } from '../fsw'
import { type Fuente, HABILIDADES, type NivelEducacion, type NivelesIdioma } from '../tipos'

/**
 * Piezas comunes de la elegibilidad por programa. Cada requisito queda en uno de tres estados:
 * se cumple, falta (con el paso para cumplirlo) o falta el dato (con la pregunta exacta).
 * Nunca se responde «no calificas» a secas: lo que falta siempre trae su paso.
 */

export type Oferta = 'ninguna' | 'canada' | 'atlantico' | 'rural' | 'francofona'

export type PerfilProgramas = {
  edad: number
  /** País de ciudadanía, código ISO de dos letras. */
  pais: string
  educacion: NivelEducacion
  ingles: NivelesIdioma | null
  frances: NivelesIdioma | null
  /** TEER de la ocupación en que más trabajaste; null = la persona no lo sabe. */
  teer: Teer | null
  /** Años de trabajo pagado en los últimos 10 años, dentro y fuera de Canadá. */
  anios_10: number
  /** De esos, cuántos en los últimos 5 y en los últimos 3 años; null = no lo dijo. */
  anios_5: number | null
  anios_3: number | null
  /** Años trabajados en Canadá con permiso en los últimos 3 años; null = no lo dijo. */
  canada_3: number | null
  /** ¿Esa experiencia es en un oficio de los grupos que acepta FST? null = no sabe. */
  oficio_fst: boolean | null
  certificado_oficio: boolean
  nominacion: boolean
  oferta: Oferta
  oferta_teer: Teer | null
  permiso_trabajo_canada: boolean
  /** Ahorros disponibles en dólares canadienses; null = no lo dijo. */
  fondos_cad: number | null
  /** Personas de la familia, incluida la persona (cuenta para los fondos). */
  miembros: number
}

export type Requisito = {
  texto: string
  estado: 'cumple' | 'falta' | 'pregunta'
  /** Qué hacer para cumplirlo (si falta) o la pregunta exacta (si falta el dato). */
  paso?: string
  /** Paso que toma meses o años (trabajar en Canadá, una oferta, una nominación). */
  grande?: boolean
}

export type EstadoPrograma = 'cumples' | 'falta_dato' | 'te_falta' | 'cerrado'

export type EvaluacionPrograma = {
  id: string
  nombre: string
  /** Nombre oficial en inglés, para que la persona lo reconozca en canada.ca. */
  oficial: string
  tipo: 'residencia' | 'puente'
  resumen: string
  estado: EstadoPrograma
  requisitos: Requisito[]
  /** Escalera: los pasos de lo que falta, en el orden en que conviene darlos. */
  pasos: string[]
  notas: string[]
  fuentes: Fuente[]
}

export const cumple = (texto: string): Requisito => ({ texto, estado: 'cumple' })
export const falta = (texto: string, paso: string): Requisito => ({ texto, estado: 'falta', paso })
export const pregunta = (texto: string, paso: string): Requisito => ({
  texto,
  estado: 'pregunta',
  paso,
})

/** Marca un requisito pendiente como paso grande, para no contarlo igual que uno corto. */
export const pasoGrande = (r: Requisito): Requisito =>
  r.estado === 'falta' ? { ...r, grande: true } : r

/** Cuánto cuesta lo que falta: un paso grande pesa más que varios cortos. */
export const esfuerzo = (e: Pick<EvaluacionPrograma, 'requisitos'>) =>
  e.requisitos
    .filter((r) => r.estado === 'falta')
    .reduce((total, r) => total + (r.grande ? 5 : 1), 0)

export const si = (condicion: boolean, texto: string, paso: string) =>
  condicion ? cumple(texto) : falta(texto, paso)

export function evaluacion(
  base: Omit<EvaluacionPrograma, 'estado' | 'pasos'>,
  cerrado = false,
): EvaluacionPrograma {
  const r = base.requisitos
  const estado: EstadoPrograma = cerrado
    ? 'cerrado'
    : r.some((x) => x.estado === 'falta')
      ? 'te_falta'
      : r.some((x) => x.estado === 'pregunta')
        ? 'falta_dato'
        : 'cumples'
  const pasos = r.filter((x) => x.estado === 'falta' && x.paso).map((x) => x.paso as string)
  return { ...base, estado, pasos }
}

const ORDEN_EDUCACION: NivelEducacion[] = [
  'ninguna',
  'secundaria',
  'postsecundaria_1',
  'postsecundaria_2',
  'licenciatura',
  'dos_o_mas',
  'maestria',
  'doctorado',
]
export const educacionAlMenos = (e: NivelEducacion, minimo: NivelEducacion) =>
  ORDEN_EDUCACION.indexOf(e) >= ORDEN_EDUCACION.indexOf(minimo)

const alcanza = (n: NivelesIdioma | null, minimos: NivelesIdioma) =>
  n !== null && HABILIDADES.every((h) => n[h] >= minimos[h])

export const parejo = (nivel: number): NivelesIdioma => ({
  habla: nivel,
  escucha: nivel,
  lectura: nivel,
  escritura: nivel,
})

/** ¿Alguno de los dos idiomas oficiales llega al mínimo en las cuatro habilidades? */
export const idiomaAlcanza = (p: PerfilProgramas, minimos: NivelesIdioma) =>
  alcanza(p.ingles, minimos) || alcanza(p.frances, minimos)

export const francesAlcanza = (p: PerfilProgramas, minimos: NivelesIdioma) =>
  alcanza(p.frances, minimos)

export const requisitoIdioma = (p: PerfilProgramas, nivel: number) =>
  si(
    idiomaAlcanza(p, parejo(nivel)),
    `Inglés o francés en nivel ${nivel} o más en las cuatro habilidades`,
    `Rendir IELTS, CELPIP o PTE Core (inglés), o TEF o TCF Canada (francés), y llegar a nivel ${nivel} en habla, escucha, lectura y escritura.`,
  )

type Tabla = { por_tamano: readonly number[]; adicional: number }

/**
 * Fondos con la tabla oficial de cada programa. Quien ya trabaja en Canadá con permiso (y en
 * Express Entry, además, con oferta) está exento según la página oficial.
 */
export function requisitoFondos(p: PerfilProgramas, tabla: Tabla | undefined, exento: boolean) {
  const monto = tabla ? montoPorTamano(p.miembros, tabla) : fondosRequeridos(p.miembros).monto
  const texto = `Fondos para instalarte: ${miles(monto)} dólares canadienses para ${p.miembros} persona(s)`
  if (exento) return cumple(`${texto} (no te los piden: ya trabajas en Canadá con permiso)`)
  if (p.fondos_cad === null) {
    return pregunta(texto, '¿Cuánto dinero tienes ahorrado (en dólares canadienses)?')
  }
  return si(
    p.fondos_cad >= monto,
    texto,
    `Reunir ${miles(monto - p.fondos_cad)} dólares canadienses más y mantenerlos en tu cuenta.`,
  )
}

/** Experiencia en una de las TEER aceptadas; si no se sabe la TEER, se pregunta. */
export function requisitoExperiencia(
  p: PerfilProgramas,
  anios: number | null,
  minimo: number,
  ventana: number,
  teers: readonly Teer[],
  texto: string,
  paso: string,
) {
  if (anios === null) {
    return pregunta(texto, `¿Cuántos años trabajaste en los últimos ${ventana} años?`)
  }
  if (anios < minimo) return falta(texto, paso)
  if (p.teer === null) {
    return pregunta(texto, '¿Qué nivel (TEER) tiene tu ocupación? Búscalo en la NOC con tu cargo.')
  }
  return si(teers.includes(p.teer), texto, paso)
}
