import { describe, expect, it } from 'vitest'
import { precioValido } from '@/lib/ajustes-sitio'
import { costoDeTokens, costosPorPersona } from '@/lib/costos'

const fila = (u: string, tipo: 'chat' | 'estrategia', e: number, s: number) => ({
  usuario_id: u,
  tipo,
  tokens_entrada: e,
  tokens_salida: s,
})

describe('costo del asistente', () => {
  it('multiplica los tokens por el precio por millón', () => {
    expect(costoDeTokens(1_000_000, 500_000, { entrada: 3, salida: 15 })).toBeCloseTo(10.5)
  })
  it('sin precios no inventa costo', () => {
    const r = costosPorPersona([fila('a', 'chat', 1000, 200)], null)
    expect(r[0]?.costo).toBeNull()
    expect(r[0]?.tokensEntrada).toBe(1000)
  })
  it('agrupa por persona y ordena de más a menos costoso', () => {
    const r = costosPorPersona(
      [
        fila('a', 'chat', 100, 10),
        fila('b', 'estrategia', 900_000, 100_000),
        fila('a', 'estrategia', 100, 10),
      ],
      { entrada: 1, salida: 1 },
    )
    expect(r.map((x) => x.usuario_id)).toEqual(['b', 'a'])
    expect(r[1]).toMatchObject({ usos: 2, chat: 1, estrategias: 1 })
  })
  it('valida el precio escrito a mano', () => {
    expect(precioValido('3,5')).toBe(3.5)
    expect(precioValido('abc')).toBeNull()
    expect(precioValido('-1')).toBeNull()
    expect(precioValido('')).toBeNull()
  })
})
