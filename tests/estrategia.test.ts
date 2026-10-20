import { describe, expect, it } from 'vitest'
import { EstrategiaIA } from '@/lib/estrategia/esquema'
import { conEvidencia, evidenciaDeNoc } from '@/lib/estrategia/evidencia'
import type { ArchivoDemanda, ArchivoEmpleadores } from '@/lib/ingesta/tipos'

const empleadores: ArchivoEmpleadores = {
  fuentes: [],
  nocs: { '70010': 'Construction managers' },
  empleadores: [
    {
      nombre: 'A',
      ciudad: 'X',
      provincia: 'Alberta',
      postal: '',
      ocupaciones: [{ noc: '70010', lmias: 1, puestos: 2 }],
      corrientes: [],
      trimestres: [],
      lmias: 1,
      puestos: 2,
    },
    {
      nombre: 'B',
      ciudad: 'Y',
      provincia: 'Alberta',
      postal: '',
      ocupaciones: [{ noc: '70010', lmias: 1, puestos: 3 }],
      corrientes: [],
      trimestres: [],
      lmias: 1,
      puestos: 3,
    },
    {
      nombre: 'C',
      ciudad: 'Z',
      provincia: 'Ontario',
      postal: '',
      ocupaciones: [{ noc: '99999', lmias: 1, puestos: 1 }],
      corrientes: [],
      trimestres: [],
      lmias: 1,
      puestos: 1,
    },
  ],
}
const demanda: ArchivoDemanda = { fuentes: [], meses: [], total_avisos: 0, ocupaciones: {} }

const ruta = (nocs: string[]) => ({
  id: 'lmia-construccion',
  nombre: 'LMIA',
  tipo: 'trabajo' as const,
  viabilidad: 'media' as const,
  por_que: 'x',
  nocs,
  primer_paso: 'y',
  pasos: [],
  riesgos: [],
  valida: 'RCIC',
  por_verificar: [],
})

describe('evidencia oficial de la estrategia', () => {
  it('cuenta empleadores y puestos por código y ordena provincias', () => {
    const ev = evidenciaDeNoc('70010', empleadores, demanda)
    expect(ev?.empleadores).toBe(2)
    expect(ev?.puestos).toBe(5)
    expect(ev?.provincias[0]).toEqual({ provincia: 'Alberta', empleadores: 2 })
    expect(ev?.teer).toBe(0)
  })

  it('un código que no existe queda como no verificado y sin cifras', () => {
    const e = EstrategiaIA.parse({
      resumen: 'r',
      lectura: { fortalezas: [], vacios: [], por_comprobar: [], cuidado_con: [] },
      rutas: [ruta(['70010', '12345'])],
      tablero: [],
      documentos: [],
      puertas_raras: [],
      sin_camino: null,
      preguntas: [],
    })
    const r = conEvidencia(e, empleadores, demanda).rutas[0]
    expect(r?.evidencia.map((x) => x.noc)).toEqual(['70010'])
    expect(r?.nocs_no_verificados).toEqual(['12345'])
  })
})
