import { describe, expect, it } from 'vitest'
import { DIAGNOSTICO_INICIAL, diagnosticar } from '@/lib/perfil-diagnostico'
import { aPerfilCRS, faltantes } from '@/lib/perfil-formulario'
import { calcularCRS, type PerfilCRS } from '@/lib/reglas/crs'
import { OCUPACIONES_SALARIO_ALTO } from '@/lib/reglas/datos/salario-alto-2026-11'

// Reglas del 3-nov-2026 (criterios del CRS y lista de salario alto de IRCC).
const nivel = (n: number) => ({ habla: n, escucha: n, lectura: n, escritura: n })
const base: PerfilCRS = {
  edad: 29,
  pareja: null,
  educacion: 'licenciatura',
  primer_idioma: 'ingles',
  niveles_primer_idioma: nivel(9),
  niveles_segundo_idioma: null,
  experiencia_canada_anios: 0,
  experiencia_extranjera_anios: 0,
  certificado_calificacion: false,
  nominacion_provincial: false,
  hermano_en_canada: false,
  estudios_canada: 'ninguno',
}
const total = (p: Partial<PerfilCRS>) => calcularCRS({ ...base, ...p }).total

describe('integración laboral', () => {
  it('la lista oficial tiene 186 ocupaciones', () => {
    expect(OCUPACIONES_SALARIO_ALTO).toHaveLength(186)
  })

  it('una oferta suma 100, 70 o 50 según el nivel, y nada fuera de la lista', () => {
    expect(total({ noc_oferta: '21330' }) - total({})).toBe(100)
    expect(total({ noc_oferta: '21222' }) - total({})).toBe(70)
    expect(total({ noc_oferta: '72014' }) - total({})).toBe(50)
    expect(total({ noc_oferta: '65310' })).toBe(total({}))
  })

  it('con experiencia en Canadá cuenta lo mayor, nunca las dos', () => {
    const conTrabajo = { experiencia_canada_anios: 1, noc_experiencia_canada: '21222' }
    // 40 por 1 año + 40 por salario alto = 80, más que una oferta de 70.
    expect(total({ ...conTrabajo, noc_oferta: '21222' })).toBe(total(conTrabajo))
    // Una oferta de 100 supera esos 80: reemplaza, no se suma.
    expect(total({ ...conTrabajo, noc_oferta: '21330' }) - total(conTrabajo)).toBe(20)
  })
})

const persona = {
  ...DIAGNOSTICO_INICIAL,
  edad: '36',
  con_pareja: true,
  idioma_1: {
    prueba: 'ielts_general' as const,
    notas: { habla: '6', escucha: '6', lectura: '6', escritura: '6' },
  },
  pareja_idioma: {
    prueba: 'ielts_general' as const,
    notas: { habla: '5', escucha: '5', lectura: '5', escritura: '5' },
  },
  experiencia_extranjera: '6',
  teer: '1' as const,
}

describe('errores encontrados en la auditoría del 2026-12-23', () => {
  it('6 años o más de experiencia dan 15 puntos en FSW', () => {
    expect(diagnosticar(persona).fsw.total).toBe(68)
  })

  it('la experiencia TEER 4 y 5 no puntúa en CRS ni en FSW', () => {
    const teer5 = { ...persona, teer: '5' as const }
    expect(aPerfilCRS(teer5).experiencia_extranjera_anios).toBe(0)
    expect(diagnosticar(teer5).fsw.lineas.find((l) => l.factor === 'Experiencia')?.puntos).toBe(0)
  })

  it('las notas que no existen se avisan en vez de puntuar', () => {
    const mala = {
      ...persona,
      idioma_1: {
        ...persona.idioma_1,
        notas: { habla: '99', escucha: 'C1', lectura: '6', escritura: '6' },
      },
    }
    expect(faltantes(mala)).toHaveLength(2)
  })

  it('un familiar que no es hermano cuenta en la adaptabilidad de FSW', () => {
    const r = diagnosticar({ ...persona, familiar_canada: true, con_pareja: false })
    expect(r.fsw.lineas.find((l) => l.factor === 'Adaptabilidad')?.puntos).toBe(5)
  })
})
