import { describe, expect, it } from 'vitest'
import { FILTROS_INICIALES, filtrarEmpleadores } from '@/lib/empleadores-filtro'
import {
  agruparEmpleadores,
  filaDeCeldas,
  separarDireccion,
  separarOcupacion,
  ubicarColumnas,
} from '@/lib/ingesta/lmia'
import { teerDeNoc } from '@/lib/ingesta/tipos'
import { buscarOcupaciones } from '@/lib/ocupaciones'
import { aCsv, actualizar, agregar, idEmpleador, leerProspectos, quitar } from '@/lib/prospectos'

// Hoja con el mismo formato que el archivo oficial de ESDC (título, encabezados, datos).
const ENCABEZADOS = [
  'Province/Territory',
  'Program Stream',
  'Employer',
  'Address',
  'Occupation',
  'Incorporate Status',
  'Approved LMIAs',
  'Approved Positions',
]
const hoja = (filas: unknown[][]) => [['Título del archivo'], ENCABEZADOS, ...filas]
const fila = (
  prov: string,
  nombre: string,
  dir: string,
  ocup: string,
  lmias: number,
  puestos: number,
) => [`${prov}      `, 'High Wage   ', nombre, dir, ocup, 'Unknown', lmias, puestos]

function cargar(etiqueta: string, filas: unknown[][]) {
  const h = hoja(filas)
  const { indices, desde } = ubicarColumnas(h)
  return { etiqueta, filas: h.slice(desde).flatMap((f) => filaDeCeldas(f, indices) ?? []) }
}

const DATOS = [
  cargar('2026T1', [
    fila('Ontario', 'Obras Norte Ltd.', 'Toronto, ON M5V 2T6', '70010-Construction managers', 1, 2),
    fila('Ontario', 'Obras Norte Ltd.', 'Toronto, ON M5V 2T6', '72310-Carpenters', 2, 5),
    fila(
      'British Columbia',
      'Pacific Build Inc.',
      'Surrey, BC V3T 1A1',
      '72014-Contractors and supervisors',
      1,
      1,
    ),
  ]),
  cargar('2025T4', [
    fila('Ontario', 'OBRAS NORTE LTD.', 'toronto, ON M5V 2T6', '72310-Carpenters', 1, 3),
  ]),
]

describe('lista oficial de empleadores con LMIA', () => {
  it('ubica las columnas por nombre aunque cambie el orden', () => {
    const invertida = [
      ['t'],
      [...ENCABEZADOS].reverse(),
      [8, 7, 'Unknown', 'x', 'y', 'Nombre', 'z', 'w'],
    ]
    const { indices } = ubicarColumnas(invertida)
    expect(indices.empleador).toBe(5)
    expect(indices.lmias).toBe(1)
  })

  it('falla en voz alta si el archivo cambia sus columnas', () => {
    expect(() => ubicarColumnas([['t'], ['Otra', 'Cosa']])).toThrow(/cambió sus columnas/)
  })

  it('limpia espacios de relleno y separa dirección y ocupación', () => {
    expect(separarDireccion('Calgary, AB T2P 1A1')).toEqual({
      ciudad: 'Calgary',
      postal: 'T2P 1A1',
    })
    expect(separarOcupacion('72310-Carpenters')).toEqual({ noc: '72310', nombre: 'Carpenters' })
    expect(DATOS[0]?.filas[0]?.provincia).toBe('Ontario')
  })

  it('junta al mismo empleador entre trimestres y ocupaciones', () => {
    const { empleadores } = agruparEmpleadores(DATOS)
    const obras = empleadores.find((e) => e.nombre === 'Obras Norte Ltd.')
    expect(empleadores).toHaveLength(2)
    expect(obras?.trimestres).toEqual(['2026T1', '2025T4'])
    expect(obras?.puestos).toBe(10)
    expect(obras?.ocupaciones.find((o) => o.noc === '72310')).toEqual({
      noc: '72310',
      lmias: 3,
      puestos: 8,
    })
  })

  it('el TEER es el segundo dígito del código NOC', () => {
    expect(teerDeNoc('70010')).toBe(0)
    expect(teerDeNoc('72310')).toBe(2)
    expect(teerDeNoc('63200')).toBe(3)
    expect(teerDeNoc('14401')).toBe(4)
    expect(teerDeNoc('7231')).toBeNull()
  })
})

describe('filtros de prospección', () => {
  const { empleadores } = agruparEmpleadores(DATOS)

  it('sin filtros devuelve todos, del que más puestos tiene', () => {
    const r = filtrarEmpleadores(empleadores, FILTROS_INICIALES)
    expect(r.map((x) => x.empleador.nombre)).toEqual(['Obras Norte Ltd.', 'Pacific Build Inc.'])
  })

  it('por ocupación cuenta solo los puestos de esa ocupación', () => {
    const r = filtrarEmpleadores(empleadores, { ...FILTROS_INICIALES, nocs: ['70010'] })
    expect(r).toHaveLength(1)
    expect(r[0]?.puestosRelevantes).toBe(2)
  })

  it('por provincia, ciudad sin tildes y trimestres mínimos', () => {
    expect(
      filtrarEmpleadores(empleadores, { ...FILTROS_INICIALES, provincia: 'British Columbia' }),
    ).toHaveLength(1)
    expect(
      filtrarEmpleadores(empleadores, { ...FILTROS_INICIALES, ciudad: 'TORONTO' }),
    ).toHaveLength(1)
    expect(
      filtrarEmpleadores(empleadores, { ...FILTROS_INICIALES, minTrimestres: 2 }),
    ).toHaveLength(1)
  })

  it('por TEER mira el nivel de la ocupación', () => {
    const r = filtrarEmpleadores(empleadores, { ...FILTROS_INICIALES, teer: '0' })
    expect(r.map((x) => x.empleador.nombre)).toEqual(['Obras Norte Ltd.'])
  })
})

describe('búsqueda de ocupaciones', () => {
  const ocupaciones = [
    { noc: '70010', nombre: 'Construction managers' },
    { noc: '72310', nombre: 'Carpenters' },
    { noc: '63101', nombre: 'Real estate agents and salespersons' },
  ]
  it('encuentra por palabra en español, con tildes o sin ellas', () => {
    expect(buscarOcupaciones('Construcción', ocupaciones).map((o) => o.noc)).toContain('70010')
    expect(buscarOcupaciones('carpintero', ocupaciones)[0]?.noc).toBe('72310')
    expect(buscarOcupaciones('bienes raíces', ocupaciones)[0]?.noc).toBe('63101')
  })
  it('encuentra por código y por nombre en inglés', () => {
    expect(buscarOcupaciones('723', ocupaciones)[0]?.noc).toBe('72310')
    expect(buscarOcupaciones('managers', ocupaciones)[0]?.noc).toBe('70010')
  })
})

describe('lista de prospección', () => {
  const { empleadores } = agruparEmpleadores(DATOS)
  const e = empleadores[0]
  if (!e) throw new Error('sin datos de prueba')

  it('agrega una sola vez, cambia de etapa y quita', () => {
    let l = agregar([], e, '2026-10-19')
    l = agregar(l, e, '2026-10-20')
    expect(l).toHaveLength(1)
    l = actualizar(
      l,
      idEmpleador(e),
      { etapa: 'contactado', nota: 'Escribí a RR. HH.' },
      '2026-10-21',
    )
    expect(l[0]).toMatchObject({ etapa: 'contactado', actualizado: '2026-10-21' })
    expect(quitar(l, idEmpleador(e))).toEqual([])
  })

  it('exporta CSV escapando comillas', () => {
    const l = actualizar(
      agregar([], e, '2026-10-19'),
      idEmpleador(e),
      { nota: 'dijo "luego"' },
      '2026-10-19',
    )
    expect(aCsv(l)).toContain('"dijo ""luego"""')
  })

  it('descarta lo guardado que está dañado', () => {
    expect(leerProspectos('no es una lista')).toBeNull()
    expect(leerProspectos([{ id: 1 }])).toBeNull()
    expect(leerProspectos(null)).toBeNull()
    expect(leerProspectos([])).toEqual([])
  })
})
