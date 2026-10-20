import { describe, expect, it } from 'vitest'
import { puedeUsarAsistente } from '@/lib/asistente/acceso'
import { contextoDelCaso } from '@/lib/asistente/contexto'
import { INSTRUCCIONES } from '@/lib/asistente/sistema'

describe('acceso al asistente', () => {
  const ruta = { plan: 'ruta', vence_en: null }
  it('el equipo y los profesionales entran sin plan', () => {
    for (const rol of ['super_admin', 'admin', 'profesional']) {
      expect(puedeUsarAsistente(rol, null, '2026-10-20')).toBe(true)
    }
  })
  it('un usuario necesita el plan Ruta vigente', () => {
    expect(puedeUsarAsistente('usuario', null, '2026-10-20')).toBe(false)
    expect(puedeUsarAsistente('usuario', { plan: 'explorar', vence_en: null }, '2026-10-20')).toBe(
      false,
    )
    expect(puedeUsarAsistente('usuario', ruta, '2026-10-20')).toBe(true)
    expect(
      puedeUsarAsistente(
        'usuario',
        { plan: 'ruta', vence_en: '2026-10-19T00:00:00Z' },
        '2026-10-20',
      ),
    ).toBe(false)
    expect(
      puedeUsarAsistente(
        'usuario',
        { plan: 'ruta', vence_en: '2026-10-20T00:00:00Z' },
        '2026-10-20',
      ),
    ).toBe(true)
  })
})

describe('contexto del asistente', () => {
  it('sin perfil lo dice y no calcula nada', () => {
    const c = contextoDelCaso({}, [], '2026-10-20')
    expect(c).toContain('aún no ha completado')
    expect(c).not.toContain('CRS')
  })
  it('las instrucciones prohíben inventar números y falsear información', () => {
    expect(INSTRUCCIONES).toMatch(/Ningún número lo inventas/)
    expect(INSTRUCCIONES).toMatch(/Nunca ayudas a falsear/)
    expect(INSTRUCCIONES).toMatch(/asistente virtual automático/)
  })
})

describe('contexto con estrategia e historia', () => {
  it('suma la historia y las rutas ya armadas, con sus cifras calculadas', () => {
    const datos = {
      historia: { quien: 'Soy constructor con diez años de experiencia en obra y gestión.' },
    }
    const estrategia = {
      resumen: 'Perfil híbrido',
      lectura: { fortalezas: [], vacios: [], por_comprobar: [], cuidado_con: [] },
      rutas: [
        {
          id: 'lmia',
          nombre: 'LMIA construcción',
          tipo: 'trabajo' as const,
          viabilidad: 'media' as const,
          por_que: 'x',
          nocs: ['70010'],
          primer_paso: 'Contactar empleadores',
          pasos: [],
          riesgos: [],
          valida: 'RCIC',
          por_verificar: [],
          nocs_no_verificados: [],
          evidencia: [
            {
              noc: '70010',
              nombre: 'Construction managers',
              teer: 0,
              empleadores: 73,
              puestos: 83,
              provincias: [],
              avisos: null,
              salario_hora_mediana: null,
            },
          ],
        },
      ],
      tablero: [],
      documentos: [],
      puertas_raras: [],
      sin_camino: null,
      preguntas: [],
    }
    const c = contextoDelCaso(datos, [], '2026-10-20', estrategia)
    expect(c).toContain('constructor')
    expect(c).toContain('LMIA construcción')
    expect(c).toContain('73 empleadores')
  })
  it('sin historia sugiere empezar por la estrategia', () => {
    expect(contextoDelCaso({}, [], '2026-10-20')).toContain('Mi estrategia')
  })
})
