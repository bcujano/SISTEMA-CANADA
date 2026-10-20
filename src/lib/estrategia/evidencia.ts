import type { ArchivoDemanda, ArchivoEmpleadores } from '../ingesta/tipos'
import { teerDeNoc } from '../ingesta/tipos'
import type { Estrategia, EstrategiaIA, EvidenciaNoc, RutaConEvidencia } from './esquema'

const TOP_PROVINCIAS = 3

/** Cifras de un código NOC sacadas de los archivos oficiales; null si el código no existe en ellos. */
export function evidenciaDeNoc(
  noc: string,
  empleadores: ArchivoEmpleadores,
  demanda: ArchivoDemanda,
): EvidenciaNoc | null {
  const nombre = empleadores.nocs[noc] ?? demanda.ocupaciones[noc]?.nombre
  if (!nombre) return null
  const porProvincia = new Map<string, number>()
  let n = 0
  let puestos = 0
  for (const e of empleadores.empleadores) {
    const o = e.ocupaciones.find((x) => x.noc === noc)
    if (!o) continue
    n += 1
    puestos += o.puestos
    porProvincia.set(e.provincia, (porProvincia.get(e.provincia) ?? 0) + 1)
  }
  const d = demanda.ocupaciones[noc]
  return {
    noc,
    nombre,
    teer: teerDeNoc(noc),
    empleadores: n,
    puestos,
    provincias: [...porProvincia]
      .sort((a, b) => b[1] - a[1])
      .slice(0, TOP_PROVINCIAS)
      .map(([provincia, empleadores]) => ({ provincia, empleadores })),
    avisos: d?.avisos ?? null,
    salario_hora_mediana: d?.salario_hora?.mediana ?? null,
  }
}

/** Valida los códigos NOC de cada ruta y les adjunta sus cifras oficiales. */
export function conEvidencia(
  e: EstrategiaIA,
  empleadores: ArchivoEmpleadores,
  demanda: ArchivoDemanda,
): Estrategia {
  const rutas: RutaConEvidencia[] = e.rutas.map((r) => {
    const evidencia: EvidenciaNoc[] = []
    const noVerificados: string[] = []
    for (const noc of new Set(r.nocs)) {
      const ev = evidenciaDeNoc(noc, empleadores, demanda)
      if (ev) evidencia.push(ev)
      else noVerificados.push(noc)
    }
    return { ...r, evidencia, nocs_no_verificados: noVerificados }
  })
  return { ...e, rutas }
}
