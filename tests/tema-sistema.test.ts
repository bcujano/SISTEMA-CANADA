import { describe, expect, it } from 'vitest'
import { cssDelTema, leerAjuste, temaConAjuste } from '@/temas/sistema/css'
import { urlGoogleFonts } from '@/temas/sistema/fuentes'
import { TEMAS_SISTEMA, temaSistemaPorId } from '@/temas/sistema/temas'

describe('temas del sistema', () => {
  it('hay dieciocho y todos tienen identificador único y colores válidos', () => {
    expect(TEMAS_SISTEMA).toHaveLength(18)
    expect(new Set(TEMAS_SISTEMA.map((t) => t.id)).size).toBe(18)
    for (const t of TEMAS_SISTEMA) {
      for (const [k, v] of Object.entries({ ...t.claro, ...t.oscuro })) {
        if (k !== 'sombra') expect(v, `${t.id}.${k}`).toMatch(/^#[0-9a-f]{6}$/i)
      }
    }
  })

  it('un tema de un solo modo fuerza ese modo en el CSS', () => {
    const css = cssDelTema(temaSistemaPorId('atlantic'))
    expect(css).toContain('color-scheme:dark')
    expect(css).not.toContain('color-scheme:light')
  })

  it('un id desconocido cae al tema inicial', () => {
    expect(temaSistemaPorId('no-existe').id).toBe('arce-sobrio')
  })

  it('el ajuste solo pisa lo que cambia y rechaza valores peligrosos', () => {
    const base = temaSistemaPorId('arce-sobrio')
    const a = leerAjuste(JSON.stringify({ claro: { acento: '#112233' }, radios: { tarjeta: 8 } }))
    const t = temaConAjuste(base, a)
    expect(t.claro.acento).toBe('#112233')
    expect(t.claro.fondo).toBe(base.claro.fondo)
    expect(t.radios.tarjeta).toBe(8)
    expect(leerAjuste(JSON.stringify({ claro: { acento: 'red;}body{display:none' } }))).toEqual({})
    expect(leerAjuste('no es json')).toEqual({})
  })

  it('las fuentes desconocidas no entran a la dirección de Google Fonts', () => {
    expect(urlGoogleFonts(['Inter', 'Fuente Inventada'])).toContain('family=Inter')
    expect(urlGoogleFonts(['Fuente Inventada'])).toBe('')
  })
})
