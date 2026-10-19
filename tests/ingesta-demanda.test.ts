import { describe, expect, it } from 'vitest'
import { dineroHora, periodoEnEspanol } from '@/lib/formato'
import { agregarDemanda, leerAvisos, percentil, resumenSalario } from '@/lib/ingesta/job-bank'
import { provinciasConDemanda, rankingDemanda, tendencia } from '@/lib/mercado'

// Mismo formato que los archivos mensuales del Job Bank: tabuladores y «NA» para vacío.
const CABECERA = [
  'NOC21 Code',
  'NOC21 Code Name',
  'Province/Territory',
  'City',
  'Vacancy Count',
  'Employment Type',
  'Salary Per',
  'Salary Minimum',
  'Salary Maximum',
].join('\t')
const linea = (...c: string[]) => c.join('\t')
const archivo = (...lineas: string[]) => [CABECERA, ...lineas].join('\r\n')

const AVISOS = leerAvisos(
  archivo(
    linea(
      '70010',
      'Construction managers',
      'Ontario',
      'Toronto',
      '2',
      'Full time',
      'Hour',
      '40',
      '50',
    ),
    linea(
      '70010',
      'Construction managers',
      'Ontario',
      'Ottawa',
      '1',
      'Part time',
      'Year',
      '90000',
      '100000',
    ),
    linea(
      '70010',
      'Construction managers',
      'Alberta',
      'Calgary',
      'NA',
      'Full time',
      'Hour',
      '30',
      '40',
    ),
    linea('NA', 'Sin código', 'Alberta', 'Calgary', '1', 'Full time', 'Hour', '20', '20'),
  ),
)

describe('avisos del Job Bank', () => {
  it('descarta los avisos sin ocupación NOC 2021 y lee vacantes y salario por hora', () => {
    expect(AVISOS).toHaveLength(3)
    expect(AVISOS[0]).toMatchObject({
      noc: '70010',
      vacantes: 2,
      tiempo_completo: true,
      hora: [40, 50],
    })
    expect(AVISOS[1]?.hora).toBeNull()
    expect(AVISOS[2]?.vacantes).toBe(1)
  })

  it('falla si el archivo cambia sus columnas', () => {
    expect(() => leerAvisos('Otra\tCosa\r\n1\t2')).toThrow(/cambió sus columnas/)
  })

  it('percentiles con interpolación', () => {
    expect(percentil([10, 20, 30, 40], 0.5)).toBe(25)
    expect(resumenSalario([1, 2, 3, 4])).toBeNull()
    expect(resumenSalario([10, 20, 30, 40, 50])).toEqual({ n: 5, p25: 20, mediana: 30, p75: 40 })
  })

  it('agrega por ocupación con serie mensual y detalle del último mes', () => {
    const { ocupaciones, total_avisos } = agregarDemanda([
      { mes: '2026-08', avisos: AVISOS.slice(0, 1) },
      { mes: '2026-09', avisos: AVISOS },
    ])
    const o = ocupaciones['70010']
    expect(total_avisos).toBe(3)
    expect(o?.serie).toEqual([1, 3])
    expect(o?.avisos).toBe(3)
    expect(o?.vacantes).toBe(4)
    expect(o?.tiempo_completo).toBe(2)
    expect(o?.por_provincia.Ontario).toEqual({ avisos: 2, vacantes: 3 })
    expect(o?.ciudades[0]?.avisos).toBe(1)
    // Con menos de 5 avisos por hora no se publica un salario: sería un dato sin respaldo.
    expect(o?.salario_hora).toBeNull()
  })
})

describe('panel de mercado', () => {
  const datos = {
    fuentes: [],
    meses: ['2026-08', '2026-09'],
    total_avisos: 3,
    ...(() => {
      const { ocupaciones } = agregarDemanda([
        { mes: '2026-08', avisos: AVISOS.slice(0, 1) },
        { mes: '2026-09', avisos: AVISOS },
      ])
      return { ocupaciones }
    })(),
  }

  it('ordena la demanda en todo Canadá y por provincia', () => {
    expect(rankingDemanda(datos, { provincia: '', teer: '' })[0]).toMatchObject({
      noc: '70010',
      avisos: 3,
    })
    expect(rankingDemanda(datos, { provincia: 'Alberta', teer: '' })[0]?.avisos).toBe(1)
    expect(rankingDemanda(datos, { provincia: 'Manitoba', teer: '' })).toEqual([])
    expect(rankingDemanda(datos, { provincia: '', teer: '2' })).toEqual([])
  })

  it('cuenta avisos por provincia y mide la tendencia', () => {
    expect(provinciasConDemanda(datos)[0]).toEqual(['Ontario', 2])
    expect(tendencia([1, 3])).toBe(200)
    expect(tendencia([0, 3])).toBeNull()
    expect(tendencia([5])).toBeNull()
  })
})

describe('formatos de fecha y dinero', () => {
  it('traduce el periodo que escribe el archivo oficial', () => {
    expect(periodoEnEspanol('January to March 2026')).toBe('enero a marzo de 2026')
    expect(periodoEnEspanol('October to December 2025')).toBe('octubre a diciembre de 2025')
  })
  it('muestra el salario por hora con centavos', () => {
    expect(dineroHora(33.5)).toMatch(/33,50/)
  })
})
