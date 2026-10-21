import { describe, expect, it } from 'vitest'
import { calcularEmbudo, type Evento, fuenteDeUrl, resumenPorCampana } from '@/lib/medicion/eventos'

const ev = (visitante: string, nombre: string, utm_campaign?: string): Evento => ({
  visitante,
  nombre,
  creado_en: '2026-10-21T00:00:00Z',
  fuente: utm_campaign ? { utm_campaign } : {},
})

describe('fuente de la visita', () => {
  it('lee utm y fbclid y el sitio de origen', () => {
    const f = fuenteDeUrl(
      '?utm_source=meta&utm_campaign=lanzamiento&fbclid=abc&otro=1',
      'https://l.facebook.com/x?y=1',
    )
    expect(f).toEqual({
      utm_source: 'meta',
      utm_campaign: 'lanzamiento',
      fbclid: 'abc',
      referente: 'l.facebook.com',
    })
  })
  it('sin parámetros queda vacía y un referente roto se ignora', () => {
    expect(fuenteDeUrl('', 'no es url')).toEqual({})
  })
})

describe('embudo', () => {
  const eventos = [
    ev('a', 'vista_inicio', 'c1'),
    ev('a', 'vista_inicio', 'c1'),
    ev('a', 'clic_cta', 'c1'),
    ev('a', 'registro', 'c1'),
    ev('b', 'vista_inicio', 'c1'),
    ev('b', 'clic_cta', 'c1'),
    ev('c', 'vista_inicio'),
    ev('d', 'vista_inicio'),
  ]
  it('cuenta personas distintas por etapa y los porcentajes', () => {
    const e = calcularEmbudo(eventos)
    expect(e[0]?.personas).toBe(4)
    expect(e[1]?.personas).toBe(2)
    expect(e[1]?.desdeAnterior).toBe(50)
    expect(e[2]?.personas).toBe(1)
    expect(e[2]?.desdeInicio).toBe(25)
    expect(e[3]?.desdeAnterior).toBe(0) // la anterior tuvo 1 y esta 0: es 0%, no «sin dato»
    expect(e[7]?.desdeAnterior).toBeNull() // la anterior tuvo 0: no hay con qué comparar
  })
  it('agrupa por campaña y calcula registro por visita', () => {
    const c = resumenPorCampana(eventos)
    const c1 = c.find((x) => x.campana === 'c1')
    expect(c1).toMatchObject({ visitas: 2, registros: 1, conversion: 50 })
    expect(c.find((x) => x.campana === 'sin campaña')?.visitas).toBe(2)
  })
})
