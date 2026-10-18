import { describe, expect, it } from 'vitest'
import { aPerfilCRS, FORMULARIO_INICIAL, faltantes } from '@/lib/perfil-formulario'
import { calcularCRS } from '@/lib/reglas/crs'
import { planDeMejora } from '@/lib/reglas/mejoras'

describe('plan de mejora', () => {
  // Perfil difícil a propósito: secundaria, sin prueba de idioma, 30 años.
  const perfil = aPerfilCRS({
    ...FORMULARIO_INICIAL,
    edad: '30',
    educacion: 'secundaria',
    idioma_1: { ...FORMULARIO_INICIAL.idioma_1, prueba: 'ninguna' },
    experiencia_extranjera: '3',
  })

  it('cada mejora es exactamente la diferencia de recalcular el CRS', () => {
    const actual = calcularCRS(perfil).total
    const idioma7 = planDeMejora(perfil).find((m) => m.id === 'idioma-7')
    const recalculado = calcularCRS({
      ...perfil,
      niveles_primer_idioma: { habla: 7, escucha: 7, lectura: 7, escritura: 7 },
    }).total
    expect(idioma7?.puntos).toBe(recalculado - actual)
  })

  it('a un perfil sin título ni inglés siempre le da una escalera, ordenada de mayor a menor', () => {
    const plan = planDeMejora(perfil).filter((m) => m.tipo === 'mejora')
    expect(plan.length).toBeGreaterThan(3)
    const puntos = plan.map((m) => m.puntos)
    expect(puntos).toEqual([...puntos].sort((a, b) => b - a))
  })

  it('avisa que cumplir años resta puntos desde los 30', () => {
    expect(planDeMejora(perfil).find((m) => m.id === 'edad')?.puntos).toBeLessThan(0)
  })
})

describe('formulario', () => {
  it('pide la edad y las cuatro notas antes de calcular', () => {
    expect(faltantes(FORMULARIO_INICIAL)).toEqual([
      'Tu edad',
      'Las cuatro notas de tu prueba de idioma',
    ])
  })
  it('convierte las notas de IELTS con coma decimal', () => {
    const p = aPerfilCRS({
      ...FORMULARIO_INICIAL,
      edad: '29',
      idioma_1: {
        prueba: 'ielts_general',
        notas: { habla: '7', escucha: '8', lectura: '7', escritura: '6,5' },
      },
    })
    expect(p.niveles_primer_idioma).toEqual({ habla: 9, escucha: 9, lectura: 9, escritura: 8 })
  })
})
