import { describe, expect, it } from 'vitest'
import { escalera, puertas, VIAS } from '@/lib/vias'
import { type Entrada, SENALES_INICIALES } from '@/lib/vias/senales'

const base: Entrada = { ...SENALES_INICIALES, edad: null }

describe('catálogo de vías', () => {
  it('cada vía tiene id único, fuente https y fecha de revisión', () => {
    const ids = VIAS.map((v) => v.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const v of VIAS) {
      expect(v.fuente.url).toMatch(/^https:\/\//)
      expect(v.fuente.fecha).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(v.resumen.length).toBeGreaterThan(20)
    }
  })

  it('las vías cerradas o pausadas nunca aparecen como «aplica»', () => {
    const todo: Entrada = {
      ...base,
      nacionalidades: ['mx', 'cl', 'co', 'ht'],
      frances: 'avanzado',
      ingles: 'avanzado',
      area: 'cuidado',
      universitario: 'si',
      oferta_empleo: 'si',
      multinacional: 'si',
      pareja_canadiense: 'si',
      ascendencia_canadiense: 'si',
      familia_canadiense: 'si',
      en_canada: 'trabajador',
      dinero: 'suficiente',
    }
    for (const p of puertas(todo)) {
      if (p.via.estado === 'cerrada' || p.via.estado === 'pausada') {
        expect(p.lectura.nivel).toBe('no_hoy')
      }
    }
  })

  it('el perfil más difícil no se queda sin escalera', () => {
    const dificil: Entrada = {
      ...base,
      nacionalidades: ['ve'],
      en_canada: 'no',
      ingles: 'ninguno',
      frances: 'ninguno',
      area: 'otra',
      universitario: 'no',
      estudia_hoy: 'no',
      oferta_empleo: 'no',
      multinacional: 'no',
      dinero: 'poco',
      pareja_canadiense: 'no',
      ascendencia_canadiense: 'no',
      familia_canadiense: 'no',
      antecedentes: 'ninguno',
      edad: 45,
    }
    const lista = puertas(dificil)
    const pasos = escalera(lista)
    expect(pasos.length).toBeGreaterThan(0)
    expect(pasos[0]?.vias.length).toBeGreaterThan(0)
  })

  it('la ascendencia canadiense se detecta y la nacionalidad abre tratados', () => {
    const l = puertas({
      ...base,
      ascendencia_canadiense: 'si',
      nacionalidades: ['mx'],
      universitario: 'si',
    })
    const nivel = (id: string) => l.find((p) => p.via.id === id)?.lectura.nivel
    expect(nivel('ciudadania-descendencia')).toBe('aplica')
    expect(nivel('t-mec')).toBe('posible')
    expect(nivel('tlc-chile')).toBe('no_hoy')
    expect(nivel('iec')).toBe('no_hoy')
  })

  it('sin datos, pide el dato en vez de suponerlo', () => {
    const l = puertas(base)
    expect(l.find((p) => p.via.id === 't-mec')?.lectura.nivel).toBe('falta_dato')
  })
})
