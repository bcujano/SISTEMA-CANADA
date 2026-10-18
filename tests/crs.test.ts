import { describe, expect, it } from 'vitest'
import { SIN_PRUEBA } from '@/lib/reglas/clb'
import { calcularCRS, type PerfilCRS } from '@/lib/reglas/crs'

// Casos calculados a mano con las tablas oficiales del CRS (canada.ca, página del 2026-10-16).
// Pendiente: contrastarlos además con la calculadora oficial de IRCC.

const nivel = (n: number) => ({ habla: n, escucha: n, lectura: n, escritura: n })

const base: PerfilCRS = {
  edad: 29,
  pareja: null,
  educacion: 'maestria',
  primer_idioma: 'ingles',
  niveles_primer_idioma: nivel(9),
  niveles_segundo_idioma: null,
  experiencia_canada_anios: 0,
  experiencia_extranjera_anios: 3,
  certificado_calificacion: false,
  nominacion_provincial: false,
  hermano_en_canada: false,
  estudios_canada: 'ninguno',
}

describe('calcularCRS', () => {
  it('profesional de 29 años, maestría, CLB 9 y 3 años de experiencia: 469', () => {
    const r = calcularCRS(base)
    expect(r.total).toBe(469)
    expect(r.lineas.find((l) => l.factor === 'Edad')?.puntos).toBe(110)
    expect(r.lineas.find((l) => l.factor === 'Educación')?.puntos).toBe(135)
  })

  it('con pareja acompañante usa la columna «con pareja» y suma sus factores: 284', () => {
    const r = calcularCRS({
      ...base,
      edad: 35,
      educacion: 'licenciatura',
      niveles_primer_idioma: nivel(7),
      experiencia_extranjera_anios: 2,
      pareja: { educacion: 'licenciatura', idioma: nivel(5), experiencia_canada_anios: 0 },
    })
    expect(r.total).toBe(284)
  })

  it('sin título universitario ni inglés: 135, y el idioma no habilita transferibilidad', () => {
    const r = calcularCRS({
      ...base,
      edad: 30,
      educacion: 'secundaria',
      niveles_primer_idioma: SIN_PRUEBA,
      experiencia_extranjera_anios: 5,
    })
    expect(r.total).toBe(135)
  })

  it('francés NCLC 7 con inglés CLB 5 suma el bono de 50: 390', () => {
    const r = calcularCRS({
      ...base,
      edad: 28,
      educacion: 'licenciatura',
      primer_idioma: 'frances',
      niveles_primer_idioma: nivel(7),
      niveles_segundo_idioma: nivel(5),
    })
    expect(r.lineas.find((l) => l.factor === 'Francés')?.puntos).toBe(50)
    expect(r.total).toBe(390)
  })

  it('los puntos adicionales no pasan de 600', () => {
    const r = calcularCRS({
      ...base,
      nominacion_provincial: true,
      hermano_en_canada: true,
      estudios_canada: '3_o_mas',
    })
    expect(r.total).toBe(469 + 600)
  })

  it('el segundo idioma con pareja tiene tope de 22', () => {
    const r = calcularCRS({
      ...base,
      pareja: { educacion: 'ninguna', idioma: SIN_PRUEBA, experiencia_canada_anios: 0 },
      niveles_segundo_idioma: nivel(9),
    })
    expect(r.lineas.find((l) => l.factor === 'Segundo idioma oficial')?.puntos).toBe(22)
  })

  it('deja la fuente y la versión de reglas para reproducir el cálculo', () => {
    const r = calcularCRS(base)
    expect(r.version_reglas).toBe('crs-2026-10-16')
    expect(r.fuentes[0]?.url).toContain('canada.ca')
  })
})
