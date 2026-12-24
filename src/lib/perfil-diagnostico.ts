import { teerDeNoc } from './ingesta/tipos'
import {
  aPerfilCRS,
  aPerfilFSW,
  FORMULARIO_INICIAL,
  type Formulario,
  niveles,
} from './perfil-formulario'
import { PRUEBAS } from './reglas/datos/idiomas-2026-10'
import type { Teer } from './reglas/datos/programas-2026-10'
import { calcularFSW } from './reglas/fsw'
import { evaluarProgramas, mapaDeCaminos } from './reglas/programas'
import type { Oferta, PerfilProgramas } from './reglas/programas/comun'

/**
 * Lo que el diagnóstico pregunta además de la calculadora. Un campo vacío no se rellena con un
 * supuesto: llega al motor como «no lo dijo» y el motor devuelve la pregunta exacta.
 */

export type Respuesta = '' | 'si' | 'no'

export type FormularioDiagnostico = Formulario & {
  pais: string
  anios_5: string
  anios_3: string
  canada_3: string
  oficio_fst: Respuesta
  oferta: Oferta
  oferta_teer: '' | `${Teer}`
  permiso_trabajo_canada: boolean
  fondos_cad: string
  hijos: string
}

export const DIAGNOSTICO_INICIAL: FormularioDiagnostico = {
  ...FORMULARIO_INICIAL,
  pais: '',
  anios_5: '',
  anios_3: '',
  canada_3: '',
  oficio_fst: '',
  oferta: 'ninguna',
  oferta_teer: '',
  permiso_trabajo_canada: false,
  fondos_cad: '',
  hijos: '0',
}

/** Países de Latinoamérica; el código sirve para cruzar convenios como Experiencia Internacional. */
export const PAISES: { codigo: string; nombre: string }[] = [
  { codigo: 'AR', nombre: 'Argentina' },
  { codigo: 'BO', nombre: 'Bolivia' },
  { codigo: 'BR', nombre: 'Brasil' },
  { codigo: 'CL', nombre: 'Chile' },
  { codigo: 'CO', nombre: 'Colombia' },
  { codigo: 'CR', nombre: 'Costa Rica' },
  { codigo: 'CU', nombre: 'Cuba' },
  { codigo: 'EC', nombre: 'Ecuador' },
  { codigo: 'SV', nombre: 'El Salvador' },
  { codigo: 'GT', nombre: 'Guatemala' },
  { codigo: 'HN', nombre: 'Honduras' },
  { codigo: 'MX', nombre: 'México' },
  { codigo: 'NI', nombre: 'Nicaragua' },
  { codigo: 'PA', nombre: 'Panamá' },
  { codigo: 'PY', nombre: 'Paraguay' },
  { codigo: 'PE', nombre: 'Perú' },
  { codigo: 'PR', nombre: 'Puerto Rico' },
  { codigo: 'DO', nombre: 'República Dominicana' },
  { codigo: 'UY', nombre: 'Uruguay' },
  { codigo: 'VE', nombre: 'Venezuela' },
  { codigo: 'XX', nombre: 'Otro país' },
]

const entero = (t: string) => {
  const n = Number(t.replace(',', '.'))
  return t.trim() !== '' && Number.isFinite(n) && n >= 0 ? n : null
}
const aniosDe = (t: string) => entero(t) ?? 0
const teer = (t: '' | `${Teer}`) => (t === '' ? null : (Number(t) as Teer))
const respuesta = (r: Respuesta) => (r === '' ? null : r === 'si')

/** Niveles del idioma pedido según las pruebas que la persona cargó; null = sin prueba. */
function nivelesEn(f: Formulario, idioma: 'ingles' | 'frances') {
  const prueba = [f.idioma_1, f.idioma_2].find(
    (p) => p.prueba !== 'ninguna' && PRUEBAS[p.prueba].idioma === idioma,
  )
  return prueba ? niveles(prueba) : null
}

export function aPerfilProgramas(f: FormularioDiagnostico): PerfilProgramas {
  const crs = aPerfilCRS(f)
  return {
    edad: crs.edad,
    pais: f.pais,
    educacion: crs.educacion,
    ingles: nivelesEn(f, 'ingles'),
    frances: nivelesEn(f, 'frances'),
    teer: teer(f.teer),
    anios_10: aniosDe(f.experiencia_extranjera) + aniosDe(f.experiencia_canada),
    anios_5: entero(f.anios_5),
    anios_3: entero(f.anios_3),
    canada_3: aniosDe(f.experiencia_canada) === 0 ? 0 : entero(f.canada_3),
    oficio_fst: respuesta(f.oficio_fst),
    certificado_oficio: crs.certificado_calificacion,
    nominacion: crs.nominacion_provincial,
    // Si ya dijo de qué ocupación es su oferta, hay oferta aunque no haya marcado de quién.
    oferta: f.oferta === 'ninguna' && f.noc_oferta ? 'canada' : f.oferta,
    oferta_teer:
      f.oferta === 'ninguna' ? (teerDeNoc(f.noc_oferta) as Teer | null) : teer(f.oferta_teer),
    permiso_trabajo_canada: f.permiso_trabajo_canada,
    fondos_cad: entero(f.fondos_cad),
    miembros: 1 + (f.con_pareja ? 1 : 0) + (entero(f.hijos) ?? 0),
  }
}

/** Diagnóstico completo: grilla FSW, evaluación de cada vía y el mapa ordenado. */
export function diagnosticar(f: FormularioDiagnostico) {
  const perfil = aPerfilProgramas(f)
  const fsw = calcularFSW({
    ...aPerfilFSW(f),
    empleo_acordado:
      perfil.oferta !== 'ninguna' && perfil.oferta_teer !== null && perfil.oferta_teer <= 3,
  })
  return { perfil, fsw, caminos: mapaDeCaminos(evaluarProgramas(perfil, fsw)) }
}

/**
 * Lo guardado del perfil, si es un objeto: se completa con los valores iniciales, así un perfil
 * guardado antes de que existiera una pregunta nueva sigue siendo válido.
 */
export function leerPerfil(v: unknown): FormularioDiagnostico | null {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return null
  const resultado: Record<string, unknown> = { ...DIAGNOSTICO_INICIAL }
  for (const [k, inicial] of Object.entries(DIAGNOSTICO_INICIAL)) {
    const dato = (v as Record<string, unknown>)[k]
    if (dato !== undefined && typeof dato === typeof inicial) resultado[k] = dato
  }
  return resultado as FormularioDiagnostico
}
