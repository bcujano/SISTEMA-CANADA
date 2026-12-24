import { teerDeNoc } from './ingesta/tipos'

/**
 * Búsqueda de ocupaciones NOC 2021 por código o por nombre, en español o en inglés. Los nombres
 * oficiales están en inglés; estas equivalencias solo ayudan a encontrarlos y no los reemplazan.
 */

const EQUIVALENCIAS: Record<string, string[]> = {
  construccion: ['construction', 'contractor', 'building'],
  obra: ['construction', 'contractor'],
  obras: ['construction', 'contractor'],
  gerente: ['manager'],
  gerencia: ['manager'],
  director: ['manager', 'director'],
  supervisor: ['supervisor', 'contractor'],
  carpintero: ['carpenter'],
  electricista: ['electrician'],
  plomero: ['plumber'],
  soldador: ['welder'],
  albanil: ['mason', 'bricklayer', 'concrete'],
  pintor: ['painter'],
  mecanico: ['mechanic', 'technician'],
  conductor: ['driver'],
  camionero: ['truck driver'],
  chofer: ['driver'],
  cocinero: ['cook', 'chef'],
  chef: ['chef'],
  mesero: ['server', 'food and beverage'],
  limpieza: ['cleaner', 'janitor'],
  cuidador: ['caregiver', 'support worker', 'aide'],
  enfermero: ['nurse'],
  enfermera: ['nurse'],
  medico: ['physician', 'specialist'],
  ingeniero: ['engineer'],
  arquitecto: ['architect'],
  dibujante: ['drafting', 'technologist', 'technician'],
  topografo: ['survey'],
  contador: ['accountant', 'accounting'],
  administrador: ['administrator', 'administrative'],
  administrativo: ['administrative', 'clerk'],
  ventas: ['sales'],
  vendedor: ['sales', 'retail'],
  inmobiliario: ['real estate'],
  inmobiliaria: ['real estate'],
  'bienes raices': ['real estate'],
  corredor: ['broker', 'agent'],
  agente: ['agent'],
  seguros: ['insurance'],
  programador: ['programmer', 'software'],
  desarrollador: ['developer', 'software'],
  sistemas: ['information systems', 'computer'],
  maestro: ['teacher'],
  profesor: ['teacher', 'professor'],
  agricultura: ['farm', 'agricultural', 'harvesting'],
  granja: ['farm'],
  bodega: ['warehouse', 'material handler'],
  almacen: ['warehouse', 'storekeeper'],
  operador: ['operator'],
  maquinaria: ['equipment operator', 'machinery'],
  mantenimiento: ['maintenance'],
  panadero: ['baker'],
  carnicero: ['butcher'],
  peluquero: ['hairstylist'],
  mecanica: ['mechanic'],
  soporte: ['support'],
  tecnico: ['technician', 'technical', 'technologist'],
  redes: ['network'],
  informatica: ['information systems', 'computer', 'user support'],
  ninera: ['child care'],
  agricultor: ['farm', 'agricultural', 'harvesting'],
  logistica: ['logistics', 'supply chain', 'transportation', 'shipping'],
  secretaria: ['secretar', 'administrative assistant'],
  recepcionista: ['receptionist'],
  guardia: ['security'],
  jardinero: ['landscap', 'nursery'],
  psicologo: ['psycholog'],
  odontologo: ['dentist'],
  veterinario: ['veterinar'],
  abogado: ['lawyer'],
  disenador: ['designer'],
  mercadeo: ['marketing'],
  'recursos humanos': ['human resources'],
  obrero: ['labourer'],
  ayudante: ['helper', 'labourer', 'assistant'],
}

const sinTildes = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export type OcupacionBuscable = { noc: string; nombre: string }

/** Ocupaciones cuyo código empieza igual o cuyo nombre contiene todas las palabras buscadas. */
export function buscarOcupaciones(consulta: string, ocupaciones: OcupacionBuscable[], max = 12) {
  const q = sinTildes(consulta).trim()
  if (q.length < 2) return []
  if (/^\d+$/.test(q)) return ocupaciones.filter((o) => o.noc.startsWith(q)).slice(0, max)

  const palabras = q.split(/\s+/)
  const frase = EQUIVALENCIAS[q]
  // Cada palabra (o su equivalencia) tiene que aparecer en el nombre.
  const opciones = palabras.map((p) => [p, ...(EQUIVALENCIAS[p] ?? [])])
  const aciertos = ocupaciones.filter((o) => {
    const n = sinTildes(o.nombre)
    if (frase?.some((f) => n.includes(f))) return true
    return opciones.every((alt) => alt.some((a) => n.includes(a)))
  })
  return aciertos.slice(0, max)
}

export function etiquetaTeer(noc: string) {
  const t = teerDeNoc(noc)
  return t === null ? null : `TEER ${t}`
}
