/**
 * Medición del embudo: nombres de los eventos, la fuente (anuncio) de la primera visita y el cálculo
 * del embudo. Todo puro; quien guarda y lee los eventos es la base de datos.
 */

export const NOMBRES_EVENTO = [
  'vista_inicio',
  'vista_precios',
  'vista_pagina',
  'clic_cta',
  'uso_puntaje',
  'registro',
  'ingreso',
  'paso_historia',
  'paso_estrategia',
  'paso_perfil',
  'paso_diagnostico',
  'paso_empleadores',
  'paso_contactos',
  'estrategia_armada',
  'asistente_usado',
  'pago',
] as const

export type NombreEvento = (typeof NOMBRES_EVENTO)[number]

export type Fuente = Partial<
  Record<
    | 'utm_source'
    | 'utm_medium'
    | 'utm_campaign'
    | 'utm_content'
    | 'utm_term'
    | 'fbclid'
    | 'referente',
    string
  >
>

const CLAVES_FUENTE = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
] as const

/** La fuente que trae una dirección (utm_* y fbclid); vacía si no trae ninguna. Corta valores largos. */
export function fuenteDeUrl(busqueda: string, referente = ''): Fuente {
  const p = new URLSearchParams(busqueda)
  const f: Fuente = {}
  for (const k of CLAVES_FUENTE) {
    const v = p.get(k)
    if (v) f[k] = v.slice(0, 150)
  }
  if (referente) {
    try {
      f.referente = new URL(referente).hostname.slice(0, 100)
    } catch {
      // Referente que no es una dirección: se ignora.
    }
  }
  return f
}

/** Etapas del embudo, en el orden en que una persona las recorre. */
export const ETAPAS_EMBUDO: { evento: NombreEvento; texto: string }[] = [
  { evento: 'vista_inicio', texto: 'Visitó la página' },
  { evento: 'clic_cta', texto: 'Hizo clic en empezar' },
  { evento: 'registro', texto: 'Creó su cuenta' },
  { evento: 'paso_historia', texto: 'Contó su historia' },
  { evento: 'paso_estrategia', texto: 'Armó su estrategia' },
  { evento: 'paso_empleadores', texto: 'Armó su lista de empleadores' },
  { evento: 'paso_contactos', texto: 'Contactó empleadores' },
  { evento: 'pago', texto: 'Pagó' },
]

export type Evento = {
  visitante: string
  nombre: string
  creado_en: string
  fuente: Fuente | null
}

export type FilaEmbudo = {
  evento: NombreEvento
  texto: string
  personas: number
  /** Porcentaje respecto de la etapa anterior; null en la primera o si la anterior es cero. */
  desdeAnterior: number | null
  /** Porcentaje respecto de la primera etapa. */
  desdeInicio: number | null
}

/** Personas distintas que llegaron a cada etapa (un visitante cuenta una vez por etapa). */
export function calcularEmbudo(eventos: Evento[]): FilaEmbudo[] {
  const porEtapa = new Map<string, Set<string>>()
  for (const e of eventos) {
    if (!porEtapa.has(e.nombre)) porEtapa.set(e.nombre, new Set())
    porEtapa.get(e.nombre)?.add(e.visitante)
  }
  const n = (nombre: string) => porEtapa.get(nombre)?.size ?? 0
  const primera = n(ETAPAS_EMBUDO[0]?.evento ?? '')
  const pct = (a: number, b: number) => (b === 0 ? null : Math.round((a / b) * 1000) / 10)
  return ETAPAS_EMBUDO.map((etapa, i) => {
    const personas = n(etapa.evento)
    const anterior = i === 0 ? 0 : n(ETAPAS_EMBUDO[i - 1]?.evento ?? '')
    return {
      ...etapa,
      personas,
      desdeAnterior: i === 0 ? null : pct(personas, anterior),
      desdeInicio: i === 0 ? null : pct(personas, primera),
    }
  })
}

export type FilaCampana = {
  campana: string
  visitas: number
  registros: number
  estrategias: number
  /** Registros entre visitas, en porcentaje. */
  conversion: number | null
}

/** Resumen por campaña de anuncios (utm_campaign); «sin campaña» agrupa lo que llegó sin utm. */
export function resumenPorCampana(eventos: Evento[]): FilaCampana[] {
  const mapa = new Map<string, { v: Set<string>; r: Set<string>; e: Set<string> }>()
  for (const e of eventos) {
    const campana =
      e.fuente?.utm_campaign || (e.fuente?.fbclid ? 'meta sin campaña' : 'sin campaña')
    const f = mapa.get(campana) ?? { v: new Set(), r: new Set(), e: new Set() }
    if (e.nombre === 'vista_inicio') f.v.add(e.visitante)
    if (e.nombre === 'registro') f.r.add(e.visitante)
    if (e.nombre === 'paso_estrategia') f.e.add(e.visitante)
    mapa.set(campana, f)
  }
  return [...mapa]
    .map(([campana, f]) => ({
      campana,
      visitas: f.v.size,
      registros: f.r.size,
      estrategias: f.e.size,
      conversion: f.v.size === 0 ? null : Math.round((f.r.size / f.v.size) * 1000) / 10,
    }))
    .filter((f) => f.visitas + f.registros + f.estrategias > 0)
    .sort((a, b) => b.visitas - a.visitas)
}
