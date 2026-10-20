import { describe, expect, it } from 'vitest'
import { buscarPersonas, contarPorRol, type PersonaAdmin } from '@/lib/admin'
import { META_CONTACTADOS, META_EMPLEADORES, tareasDeArranque } from '@/lib/empieza'
import { HISTORIA_INICIAL } from '@/lib/estrategia/historia'
import { DIAGNOSTICO_INICIAL } from '@/lib/perfil-diagnostico'
import type { Prospecto } from '@/lib/prospectos'

const persona = (correo: string, rol: PersonaAdmin['rol']): PersonaAdmin => ({
  id: correo,
  correo,
  rol,
  creado_en: '2026-10-20T00:00:00Z',
  plan: 'explorar',
})

describe('panel de personas', () => {
  const lista = [
    persona('Ana@x.com', 'usuario'),
    persona('luis@x.com', 'admin'),
    persona('eva@y.com', 'usuario'),
  ]
  it('cuenta por rol y busca por correo sin importar mayúsculas', () => {
    expect(contarPorRol(lista)).toEqual({ super_admin: 0, admin: 1, profesional: 0, usuario: 2 })
    expect(buscarPersonas(lista, 'ANA')).toHaveLength(1)
    expect(buscarPersonas(lista, '@x.com')).toHaveLength(2)
    expect(buscarPersonas(lista, '  ')).toHaveLength(3)
  })
})

const sin = { historia: HISTORIA_INICIAL, estrategias: 0 }

describe('tareas de arranque', () => {
  const prospecto = (n: number, etapa: Prospecto['etapa']): Prospecto => ({
    id: String(n),
    nombre: `E${n}`,
    ciudad: 'X',
    provincia: 'Ontario',
    etapa,
    nota: '',
    actualizado: '2026-10-20',
  })

  it('sin nada guardado ninguna tarea está hecha', () => {
    const t = tareasDeArranque(DIAGNOSTICO_INICIAL, [], sin)
    expect(t.map((x) => x.hecho)).toEqual([false, false, false, false, false, false])
  })

  it('el perfil se completa con edad, país y prueba de idioma (o sin prueba)', () => {
    const perfil = {
      ...DIAGNOSTICO_INICIAL,
      edad: '37',
      pais: 'EC',
      idioma_1: { ...DIAGNOSTICO_INICIAL.idioma_1, prueba: 'ninguna' as const },
    }
    expect(tareasDeArranque(perfil, [], sin)[2]?.hecho).toBe(true)
  })

  it('cuenta empleadores y contactados; descartados y por contactar no son contactos', () => {
    const lista = [
      ...Array.from({ length: META_EMPLEADORES }, (_, i) => prospecto(i, 'por_contactar')),
      ...Array.from({ length: META_CONTACTADOS }, (_, i) => prospecto(100 + i, 'contactado')),
      prospecto(200, 'descartado'),
    ]
    const t = tareasDeArranque(DIAGNOSTICO_INICIAL, lista, sin)
    expect(t[4]?.hecho).toBe(true)
    expect(t[5]?.avance).toEqual({ actual: META_CONTACTADOS, meta: META_CONTACTADOS })
    expect(t[5]?.hecho).toBe(true)
    expect(tareasDeArranque(DIAGNOSTICO_INICIAL, lista.slice(0, 12), sin)[5]?.avance?.actual).toBe(
      2,
    )
  })
})
