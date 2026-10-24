import { describe, expect, it } from 'vitest'
import {
  armarCurriculos,
  cifrasDe,
  cifrasRespaldadas,
  citaEnTexto,
  variantesValidas,
} from '@/lib/curriculo/congruencia'
import type { CurriculosIA } from '@/lib/curriculo/esquema'
import { curriculoAMarkdown } from '@/lib/curriculo/markdown'
import { CONTACTO_INICIAL, type Trayectoria } from '@/lib/curriculo/trayectoria'
import type { ArchivoDemanda, ArchivoEmpleadores } from '@/lib/ingesta/tipos'

const t: Trayectoria = {
  puestos: [
    {
      id: 'p1',
      cargo: 'Gerente de obra',
      empresa: 'Constructora Andina',
      lugar: 'Quito, Ecuador',
      desde: '2018-03',
      hasta: '',
      funciones: 'Dirigí 12 obras de vivienda. Coordiné cuadrillas de hasta 40 trabajadores.',
      logros: 'Reduje los costos de materiales en un 15 % negociando con proveedores.',
    },
  ],
  formacion: 'Ingeniería Civil, Universidad Central',
  habilidades: 'AutoCAD, presupuestos, MS Project',
  idiomas: 'Español nativo; inglés intermedio',
}

const empleadores = {
  fuentes: [],
  nocs: { '70010': 'Construction managers', '72014': 'Contractors and supervisors' },
  empleadores: [],
} as unknown as ArchivoEmpleadores
const demanda = {
  fuentes: [],
  meses: [],
  total_avisos: 0,
  ocupaciones: {},
} as unknown as ArchivoDemanda

const variante = (
  noc: string,
  frases: { texto: string; cita: string }[],
  resumen = 'Gerente con experiencia en vivienda.',
) => ({
  id: `v-${noc}`,
  noc,
  titulo_objetivo: 'Construction Manager',
  enfoque: 'Dirección de obra',
  resumen,
  puestos: [{ puesto_id: 'p1', frases }],
  habilidades: [
    { origen: 'AutoCAD', mostrar: 'AutoCAD' },
    { origen: 'Revit', mostrar: 'Revit' },
  ],
  brechas: [],
})

describe('congruencia del currículo', () => {
  it('lee cifras sin separadores de miles', () => {
    expect(cifrasDe('1.500 y 1,500 y 15 %')).toEqual(['1500', '1500', '15'])
  })
  it('una cifra nueva no está respaldada', () => {
    expect(cifrasRespaldadas('Managed 12 sites', t.puestos[0]?.funciones ?? '')).toBe(true)
    expect(cifrasRespaldadas('Managed 20 sites', t.puestos[0]?.funciones ?? '')).toBe(false)
  })
  it('la cita tiene que estar literal (sin importar tildes ni mayúsculas)', () => {
    expect(
      citaEnTexto(
        'coordine cuadrillas de hasta 40',
        'Coordiné cuadrillas de hasta 40 trabajadores',
      ),
    ).toBe(true)
    expect(citaEnTexto('dirigí un hospital', 'Dirigí 12 obras')).toBe(false)
  })

  it('quita frases sin cita o con cifras inventadas, NOC falsas y habilidades no declaradas', () => {
    const ia: CurriculosIA = {
      variantes: [
        variante('70010', [
          { texto: 'Directed 12 housing projects', cita: 'Dirigí 12 obras de vivienda' },
          {
            texto: 'Led crews of up to 40 workers',
            cita: 'Coordiné cuadrillas de hasta 40 trabajadores',
          },
          { texto: 'Cut costs by 30%', cita: 'Reduje los costos de materiales' },
          { texto: 'Managed a hospital build', cita: 'construí un hospital' },
        ]),
        variante('99999', [{ texto: 'x', cita: 'Dirigí 12 obras de vivienda' }]),
        variante(
          '72014',
          [{ texto: 'Supervised crews', cita: 'Coordiné cuadrillas' }],
          'Tengo 10 años de experiencia.',
        ),
      ],
      nota_cobertura: null,
    }
    const c = armarCurriculos(ia, t, empleadores, demanda, '2026-10-24T00:00:00Z')
    expect(c.nocs_no_verificados).toEqual(['99999'])
    expect(c.variantes).toHaveLength(2)
    const [a, b] = c.variantes
    expect(a?.puestos[0]?.frases.map((f) => f.texto)).toEqual([
      'Directed 12 housing projects',
      'Led crews of up to 40 workers',
    ])
    expect(a?.descartadas).toBe(2)
    expect(a?.habilidades).toEqual(['AutoCAD'])
    // El resumen con cifras se reemplaza: los años de experiencia no los afirma el modelo.
    expect(b?.resumen).not.toMatch(/\d/)
    expect(variantesValidas(c).map((v) => v.noc)).toEqual(['70010'])
  })

  it('el currículo usa el cargo, la empresa y las fechas de la persona', () => {
    const ia: CurriculosIA = {
      variantes: [
        variante('70010', [
          { texto: 'Directed 12 housing projects', cita: 'Dirigí 12 obras de vivienda' },
          { texto: 'Led crews of up to 40 workers', cita: 'Coordiné cuadrillas de hasta 40' },
        ]),
      ],
      nota_cobertura: null,
    }
    const c = armarCurriculos(ia, t, empleadores, demanda, '2026-10-24T00:00:00Z')
    const md = curriculoAMarkdown(
      c.variantes[0]!,
      t,
      { ...CONTACTO_INICIAL, nombre: 'Ana Pérez' },
      'en',
    )
    expect(md).toContain('### Gerente de obra — Constructora Andina, Quito, Ecuador')
    expect(md).toContain('_Mar 2018 – Present_')
    expect(md).toContain('- Directed 12 housing projects')
    expect(md).not.toMatch(/foto|edad|estado civil/i)
  })
})
