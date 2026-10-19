import { describe, expect, it } from 'vitest'
import type { ResultadoFSW } from '@/lib/reglas/fsw'
import { evaluarProgramas, mapaDeCaminos, type PerfilProgramas } from '@/lib/reglas/programas'

// Perfiles de prueba, del doctorado a quien no tiene título ni inglés. Los mínimos salen de las
// páginas oficiales leídas el 2026-10-18 (ver datos/programas-2026-10.ts).

const nivel = (n: number) => ({ habla: n, escucha: n, lectura: n, escritura: n })
const grilla = (total: number): ResultadoFSW => ({
  total,
  aprobatorio: 67,
  elegible: total >= 67,
  lineas: [],
  bloqueos: [],
})

const base: PerfilProgramas = {
  edad: 30,
  pais: 'EC',
  educacion: 'licenciatura',
  ingles: nivel(7),
  frances: null,
  teer: 1,
  anios_10: 3,
  anios_5: 3,
  anios_3: 3,
  canada_3: 0,
  oficio_fst: false,
  certificado_oficio: false,
  nominacion: false,
  oferta: 'ninguna',
  oferta_teer: null,
  permiso_trabajo_canada: false,
  fondos_cad: 20000,
  miembros: 1,
}

const evaluar = (cambios: Partial<PerfilProgramas>, puntos = 70) =>
  Object.fromEntries(
    evaluarProgramas({ ...base, ...cambios }, grilla(puntos)).map((e) => [e.id, e]),
  )

describe('elegibilidad por programa', () => {
  it('doctorado con CLB 9 y fondos cumple FSW; sin trabajo en Canadá le falta CEC', () => {
    const r = evaluar({ educacion: 'doctorado', ingles: nivel(9), anios_10: 5 }, 78)
    expect(r.fsw?.estado).toBe('cumples')
    expect(r.cec?.estado).toBe('te_falta')
    expect(r.cec?.pasos[0]).toContain('Trabajar 1 año en Canadá')
  })

  it('FSW: con fondos por debajo de la tabla, el paso dice cuánto falta', () => {
    const r = evaluar({ fondos_cad: 10000 })
    expect(r.fsw?.estado).toBe('te_falta')
    expect(r.fsw?.pasos.some((p) => p.includes('5.263'))).toBe(true)
  })

  it('sin título ni inglés: nunca «no calificas», cada vía abierta trae su escalera', () => {
    const r = evaluarProgramas(
      {
        ...base,
        educacion: 'ninguna',
        ingles: null,
        teer: 5,
        anios_10: 4,
        anios_5: 4,
        anios_3: 3,
        fondos_cad: 0,
      },
      grilla(20),
    )
    expect(r.some((e) => e.estado === 'cumples')).toBe(false)
    for (const e of r.filter((x) => x.estado === 'te_falta'))
      expect(e.pasos.length).toBeGreaterThan(0)
    const rural = r.find((e) => e.id === 'rcip')
    // El piloto rural acepta experiencia TEER 5 (misma ocupación); el Atlántico no.
    expect(rural?.requisitos[1]?.estado).toBe('cumple')
    expect(r.find((e) => e.id === 'aip')?.requisitos[1]?.estado).toBe('falta')
  })

  it('soldador con CLB 5/4, 2 años y oferta cumple FST sin título', () => {
    const r = evaluar({
      educacion: 'secundaria',
      ingles: { habla: 5, escucha: 5, lectura: 4, escritura: 4 },
      teer: 2,
      oficio_fst: true,
      anios_5: 2,
      oferta: 'canada',
      oferta_teer: 2,
    })
    expect(r.fst?.estado).toBe('cumples')
    expect(r.fsw?.estado).toBe('te_falta')
  })

  it('CEC: 1 año en Canadá en TEER 2 pide CLB 5, no 7', () => {
    const r = evaluar({ canada_3: 1, teer: 2, ingles: nivel(5), permiso_trabajo_canada: true })
    expect(r.cec?.estado).toBe('cumples')
  })

  it('Atlántico: oferta TEER 4, CLB 4, secundaria y permiso en Canadá (sin fondos)', () => {
    const r = evaluar({
      educacion: 'secundaria',
      ingles: nivel(4),
      teer: 4,
      anios_5: 1,
      oferta: 'atlantico',
      oferta_teer: 4,
      permiso_trabajo_canada: true,
      fondos_cad: 0,
    })
    expect(r.aip?.estado).toBe('cumples')
  })

  it('Atlántico: puesto TEER 1 pide 1 año de postsecundaria', () => {
    const r = evaluar({ educacion: 'secundaria', oferta: 'atlantico', oferta_teer: 1 })
    expect(r.aip?.requisitos[2]?.estado).toBe('falta')
  })

  it('piloto francófono: NCLC 5 en francés y oferta designada', () => {
    const r = evaluar({
      ingles: null,
      frances: nivel(5),
      teer: 3,
      oferta: 'francofona',
      oferta_teer: 3,
    })
    expect(r.fcip?.estado).toBe('cumples')
    expect(r.rcip?.requisitos[0]?.estado).toBe('falta')
  })

  it('fondos con la tabla de cada programa (2 personas)', () => {
    const r = evaluar({ miembros: 2, fondos_cad: null })
    expect(r.aip?.requisitos.at(-1)?.texto).toContain('4.750')
    expect(r.rcip?.requisitos.at(-1)?.texto).toContain('13.080')
    expect(r.fsw?.requisitos.at(-1)?.texto).toContain('19.001')
    expect(r.fsw?.estado).toBe('falta_dato')
  })

  it('sin TEER conocido, CEC pregunta en vez de suponer', () => {
    const r = evaluar({ canada_3: 2, teer: null })
    expect(r.cec?.estado).toBe('falta_dato')
    expect(r.cec?.requisitos[0]?.paso).toContain('TEER')
  })

  it('Experiencia Internacional: Chile hasta los 35; Ecuador no está en la lista', () => {
    expect(evaluar({ pais: 'CL', edad: 35 }).iec?.estado).toBe('cumples')
    expect(evaluar({ pais: 'CL', edad: 36 }).iec?.estado).toBe('cerrado')
    expect(evaluar({ pais: 'EC' }).iec?.estado).toBe('cerrado')
  })
})

describe('mapa de caminos', () => {
  it('ordena: cumples, falta un dato, menos pasos, cerradas al final', () => {
    const mapa = mapaDeCaminos(evaluarProgramas({ ...base, fondos_cad: null }, grilla(70)))
    const estados = mapa.map((e) => e.estado)
    const orden = { cumples: 0, falta_dato: 1, te_falta: 2, cerrado: 3 }
    expect(estados.map((e) => orden[e])).toEqual([...estados.map((e) => orden[e])].sort())
    expect(mapa.at(-1)?.id).toBe('iec')
  })
})
