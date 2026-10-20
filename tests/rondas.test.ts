import { describe, expect, it } from 'vitest'
import { candidatosPorEncima, categoriaEnEspanol, leerFeed } from '@/lib/rondas'
import feed from './fixtures/ee-rondas.json'

// Valores reales del feed de IRCC leídos el 2026-10-18 (rondas #449 y #450).
describe('feed de rondas de Express Entry', () => {
  const rondas = leerFeed(feed)

  it('convierte texto con comas en números y ordena de la más reciente a la más vieja', () => {
    expect(rondas[0]).toMatchObject({ numero: 450, invitaciones: 5000, corte: 435 })
    expect(rondas[1]?.numero).toBe(449)
  })

  it('los tramos de la distribución suman el total publicado', () => {
    const r = rondas[0]
    const suma = r?.distribucion.tramos.reduce((s, t) => s + t.candidatos, 0)
    expect(suma).toBe(229456)
    expect(r?.distribucion.total).toBe(229456)
  })

  it('cuenta los candidatos de los tramos por encima de un puntaje', () => {
    const r = rondas[0]
    if (!r) throw new Error('sin ronda')
    expect(candidatosPorEncima(r, 500)).toBe(749 + 21638)
  })

  it('una ronda sin distribución no inventa tramos', () => {
    expect(rondas[1]?.distribucion.tramos).toEqual([])
  })

  it('un feed con otro formato falla en vez de mostrar datos dudosos', () => {
    expect(() => leerFeed({ rounds: [{ drawNumber: 'x' }] })).toThrow()
  })

  it('traduce las categorías conocidas', () => {
    expect(categoriaEnEspanol('French-Language proficiency 2026-Version 2')).toBe('Francés')
    expect(categoriaEnEspanol('Algo nuevo')).toBe('Algo nuevo')
  })
})

describe('formato de fechas oficiales', async () => {
  const { fechaInglesa, fechaLarga } = await import('@/lib/formato')
  it('convierte fechas de IRCC a español sin correr el día', () => {
    expect(fechaInglesa('October 12, 2026')).toBe('12 de octubre de 2026')
    expect(fechaLarga('2026-10-16')).toBe('16 de octubre de 2026')
    expect(fechaInglesa('sin fecha')).toBe('sin fecha')
  })
})

// Caso real del feed: dos rondas el mismo día, 91a y 91b (30-may-2018). Antes del arreglo, el feed
// completo fallaba por esas dos filas y el radar no mostraba nada.
describe('rondas con sufijo en el número', () => {
  const fila = (n: string, nombre: string, corte: string) => ({
    drawNumber: n,
    drawDate: '2018-05-30',
    drawName: nombre,
    drawSize: '200',
    drawCRS: corte,
  })
  const rondas = leerFeed({
    rounds: [
      fila('90', 'No Program Specified', '440'),
      fila('91a', 'Federal Skilled Trades', '288'),
      fila('91b', 'Provincial Nominee Program', '902'),
    ],
  })

  it('las acepta y las ordena de la más nueva a la más vieja', () => {
    expect(rondas.map((r) => r.etiqueta)).toEqual(['91b', '91a', '90'])
    expect(rondas[0]?.numero).toBe(91)
  })

  it('sigue rechazando un número que no es número de ronda', () => {
    expect(() => leerFeed({ rounds: [fila('abc', 'x', '1')] })).toThrow()
  })
})
