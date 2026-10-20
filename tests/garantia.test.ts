import { describe, expect, it } from 'vitest'
import { CONTACTOS_MIN, diasActivos, evaluarGarantia } from '@/lib/garantia'
import { DIAGNOSTICO_INICIAL } from '@/lib/perfil-diagnostico'
import type { Prospecto } from '@/lib/prospectos'

const prospecto = (i: number, dia: string, provincia = 'ON'): Prospecto => ({
  id: String(i),
  nombre: `E${i}`,
  ciudad: 'X',
  provincia,
  etapa: 'contactado',
  nota: '',
  actualizado: dia,
})

describe('garantía', () => {
  it('sin actividad no cumple nada y no hay ventana', () => {
    const g = evaluarGarantia(DIAGNOSTICO_INICIAL, [], '2026-10-20')
    expect(g.inicio).toBeNull()
    expect(g.diaDeVentana).toBe(0)
    expect(g.cumpleTodo).toBe(false)
  })

  it('cuenta días distintos solo dentro de la ventana de 14 días', () => {
    const lista = [
      prospecto(1, '2026-10-01'),
      prospecto(2, '2026-10-01'),
      prospecto(3, '2026-10-05'),
      prospecto(4, '2026-10-20'),
    ]
    expect(diasActivos(lista, '2026-10-01')).toBe(2)
  })

  it('exige el mínimo de contactos aunque haya días activos', () => {
    const lista = Array.from({ length: CONTACTOS_MIN - 1 }, (_, i) =>
      prospecto(i, `2026-10-${String((i % 14) + 1).padStart(2, '0')}`),
    )
    const g = evaluarGarantia(DIAGNOSTICO_INICIAL, lista, '2026-10-14')
    const c = g.condiciones.find((x) => x.id === 'contactos')
    expect(c?.cumple).toBe(false)
    expect(c?.actual).toBe(CONTACTOS_MIN - 1)
  })
})
