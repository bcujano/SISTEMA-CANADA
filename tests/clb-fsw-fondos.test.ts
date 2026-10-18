import { describe, expect, it } from 'vitest'
import { nivelDe, nivelesDe } from '@/lib/reglas/clb'
import { calcularFSW, fondosRequeridos } from '@/lib/reglas/fsw'

describe('equivalencias de idioma (IRCC, 2026-10-16)', () => {
  it('IELTS 7 / 8 / 7 / 7 equivale a CLB 9 en todo', () => {
    expect(nivelesDe('ielts_general', { habla: 7, escucha: 8, lectura: 7, escritura: 7 })).toEqual({
      habla: 9,
      escucha: 9,
      lectura: 9,
      escritura: 9,
    })
  })
  it('IELTS escucha 6,5 queda en CLB 7 (CLB 8 pide 7,5)', () => {
    expect(nivelDe('ielts_general', 'escucha', 6.5)).toBe(7)
  })
  it('TEF, TCF y PTE en sus tramos', () => {
    expect(nivelDe('tef_canada', 'habla', 400)).toBe(10)
    expect(nivelDe('tcf_canada', 'lectura', 500)).toBe(8)
    expect(nivelDe('pte_core', 'escritura', 89)).toBe(9)
    expect(nivelDe('celpip_general', 'habla', 3)).toBe(0)
  })
})

describe('FSW (grilla de 67 puntos)', () => {
  const perfil = {
    edad: 29,
    educacion: 'maestria' as const,
    niveles_primer_idioma: { habla: 9, escucha: 9, lectura: 9, escritura: 9 },
    niveles_segundo_idioma: null,
    experiencia_calificada_anios: 3,
    empleo_acordado: false,
    adaptabilidad: {
      idioma_pareja_clb4: false,
      estudio_propio_canada: false,
      estudio_pareja_canada: false,
      trabajo_propio_canada: false,
      trabajo_pareja_canada: false,
      familiar_en_canada: false,
    },
  }
  it('maestría, CLB 9, 3 años, 29 años: 70 y elegible', () => {
    const r = calcularFSW(perfil)
    expect(r.total).toBe(70)
    expect(r.elegible).toBe(true)
  })
  it('con CLB 6 en una habilidad no es elegible y lo dice', () => {
    const r = calcularFSW({
      ...perfil,
      niveles_primer_idioma: { ...perfil.niveles_primer_idioma, escritura: 6 },
    })
    expect(r.elegible).toBe(false)
    expect(r.bloqueos[0]).toContain('CLB/NCLC 7')
  })
  it('la adaptabilidad no pasa de 10', () => {
    const r = calcularFSW({
      ...perfil,
      adaptabilidad: {
        ...perfil.adaptabilidad,
        trabajo_propio_canada: true,
        familiar_en_canada: true,
      },
    })
    expect(r.lineas.find((l) => l.factor === 'Adaptabilidad')?.puntos).toBe(10)
  })
})

describe('prueba de fondos (tabla del 2025-07-07)', () => {
  it('una persona y familias grandes', () => {
    expect(fondosRequeridos(1).monto).toBe(15263)
    expect(fondosRequeridos(7).monto).toBe(40392)
    expect(fondosRequeridos(9).monto).toBe(40392 + 2 * 4112)
  })
})
