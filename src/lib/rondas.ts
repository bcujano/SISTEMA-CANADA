import { z } from 'zod'

/**
 * Lectura del feed oficial de rondas de Express Entry. En el feed todos los valores son texto,
 * con comas de miles («5,000»), y algunos campos traen HTML. Aquí se convierten a datos limpios
 * sin IA. Si IRCC cambia el formato, la validación falla y el radar avisa en vez de mostrar
 * números equivocados.
 */

const numero = z
  .union([z.string(), z.number()])
  .transform((v) => Number(String(v).replace(/,/g, '').trim()))
  .pipe(z.number().finite())

const RondaCruda = z.object({
  drawNumber: numero,
  drawDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  drawName: z.string(),
  drawSize: numero,
  drawCRS: numero,
  drawCutOff: z.string().optional(),
  drawDistributionAsOn: z.string().optional(),
})

export const FeedRondas = z.object({ rounds: z.array(z.looseObject(RondaCruda.shape)) })

/**
 * Tramos de la distribución de candidatos (`dd1`–`dd18`). El feed no los etiqueta: este orden
 * es el de la tabla de la página de rondas y se comprobó con sumas el 2026-10-18 (dd3 = dd4+…+dd8,
 * dd9 = dd10+…+dd14 y dd18 = total de candidatos).
 */
export const TRAMOS_DISTRIBUCION = [
  { clave: 'dd1', desde: 601, hasta: 1200 },
  { clave: 'dd2', desde: 501, hasta: 600 },
  { clave: 'dd3', desde: 451, hasta: 500, subtotal: true },
  { clave: 'dd4', desde: 491, hasta: 500 },
  { clave: 'dd5', desde: 481, hasta: 490 },
  { clave: 'dd6', desde: 471, hasta: 480 },
  { clave: 'dd7', desde: 461, hasta: 470 },
  { clave: 'dd8', desde: 451, hasta: 460 },
  { clave: 'dd9', desde: 401, hasta: 450, subtotal: true },
  { clave: 'dd10', desde: 441, hasta: 450 },
  { clave: 'dd11', desde: 431, hasta: 440 },
  { clave: 'dd12', desde: 421, hasta: 430 },
  { clave: 'dd13', desde: 411, hasta: 420 },
  { clave: 'dd14', desde: 401, hasta: 410 },
  { clave: 'dd15', desde: 351, hasta: 400 },
  { clave: 'dd16', desde: 301, hasta: 350 },
  { clave: 'dd17', desde: 0, hasta: 300 },
] as const

export type TramoDistribucion = { desde: number; hasta: number; candidatos: number }

export type Ronda = {
  numero: number
  fecha: string
  categoria: string
  invitaciones: number
  corte: number
  /** Fecha y hora del desempate tal como la publica IRCC (texto en inglés). */
  desempate: string | null
  distribucion: { al: string | null; tramos: TramoDistribucion[]; total: number | null }
}

/** Un campo vacío o ausente es «sin dato», no cero. */
const aNumero = (v: unknown) => {
  const texto = String(v ?? '')
    .replace(/,/g, '')
    .trim()
  if (texto === '') return null
  const n = Number(texto)
  return Number.isFinite(n) ? n : null
}

export function leerFeed(json: unknown): Ronda[] {
  const feed = FeedRondas.parse(json)
  return feed.rounds
    .map((cruda) => {
      const r = RondaCruda.parse(cruda)
      const extra = cruda as Record<string, unknown>
      const tramos = TRAMOS_DISTRIBUCION.filter((t) => !('subtotal' in t)).flatMap((t) => {
        const candidatos = aNumero(extra[t.clave])
        return candidatos === null ? [] : [{ desde: t.desde, hasta: t.hasta, candidatos }]
      })
      return {
        numero: r.drawNumber,
        fecha: r.drawDate,
        categoria: r.drawName.trim(),
        invitaciones: r.drawSize,
        corte: r.drawCRS,
        desempate: r.drawCutOff?.trim() || null,
        distribucion: {
          al: r.drawDistributionAsOn?.trim() || null,
          tramos,
          total: aNumero(extra.dd18),
        },
      }
    })
    .sort((a, b) => b.numero - a.numero)
}

/** Nombre de la categoría en español; lo que no se reconoce queda tal cual lo publica IRCC. */
export function categoriaEnEspanol(nombre: string) {
  const reglas: [RegExp, string][] = [
    [/canadian experience class/i, 'Experiencia canadiense (CEC)'],
    [/provincial nominee/i, 'Nominados provinciales (PNP)'],
    [/french/i, 'Francés'],
    [/healthcare|health care/i, 'Salud y servicios sociales'],
    [/trade/i, 'Oficios'],
    [/stem/i, 'Ciencia, tecnología, ingeniería y matemáticas'],
    [/physician/i, 'Médicos con experiencia canadiense'],
    [/senior manager/i, 'Gerentes senior con experiencia canadiense'],
    [/education/i, 'Educación'],
    [/agricultur/i, 'Agricultura y agroalimentos'],
    [/transport/i, 'Transporte'],
    [/federal skilled worker/i, 'Trabajadores calificados (FSW)'],
    [/no program specified|general/i, 'General (todos los programas)'],
  ]
  return reglas.find(([patron]) => patron.test(nombre))?.[1] ?? nombre
}

/**
 * Cuántos candidatos tienen, como mínimo, más puntaje: suma los tramos que empiezan por encima.
 * El tramo donde cae el puntaje no se cuenta porque el feed no dice cómo se reparte por dentro.
 */
export function candidatosPorEncima(ronda: Ronda, puntaje: number) {
  let suma = 0
  for (const t of ronda.distribucion.tramos) {
    if (t.desde > puntaje) suma += t.candidatos
  }
  return suma
}
