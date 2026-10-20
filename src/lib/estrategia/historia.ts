/**
 * «Mi historia»: lo que la persona cuenta con sus palabras y que ningún formulario captura.
 * Es la materia prima de la estrategia. Cada sección es un texto libre.
 */
export const SECCIONES_HISTORIA = [
  {
    id: 'quien',
    titulo: 'Quién eres',
    ayuda: 'Tu oficio o profesión, a qué te dedicas hoy y qué te distingue de otras personas.',
  },
  {
    id: 'logros',
    titulo: 'Lo que has construido',
    ayuda:
      'Empresas, cargos, equipos a tu cargo, proyectos, presupuestos y resultados medibles. Escribe cifras reales.',
  },
  {
    id: 'estudios',
    titulo: 'Estudios, licencias y certificaciones',
    ayuda:
      'Títulos, estudios en curso con fecha prevista, licencias profesionales, cursos y herramientas que dominas.',
  },
  {
    id: 'canada',
    titulo: 'Tu relación con Canadá',
    ayuda:
      'Si viviste allá, con qué estatus; familiares o contactos que viven allá y su situación; viajes previos; visas negadas.',
  },
  {
    id: 'familia',
    titulo: 'Tu familia',
    ayuda: 'Quién migraría contigo y qué sabe hacer cada quien (su profesión también cuenta).',
  },
  {
    id: 'recursos',
    titulo: 'Dinero, tiempo y límites',
    ayuda:
      'Cuánto puedes invertir, en cuánto tiempo quieres llegar, y qué no estás dispuesto a hacer.',
  },
  {
    id: 'ideas',
    titulo: 'Ideas, negocios o contactos que podrían abrir puertas',
    ayuda:
      'Un producto o empresa que podrías llevar, tratados o acuerdos que crees que te sirven, gente a quien podrías pedir ayuda.',
  },
] as const

export type IdHistoria = (typeof SECCIONES_HISTORIA)[number]['id']
export type Historia = Record<IdHistoria, string>

export const HISTORIA_INICIAL = Object.fromEntries(
  SECCIONES_HISTORIA.map((s) => [s.id, '']),
) as Historia

const MAX_POR_SECCION = 6000

export function leerHistoria(v: unknown): Historia | null {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return null
  const o = v as Record<string, unknown>
  const h = { ...HISTORIA_INICIAL }
  for (const s of SECCIONES_HISTORIA) {
    const t = o[s.id]
    if (typeof t === 'string') h[s.id] = t.slice(0, MAX_POR_SECCION)
  }
  return h
}

export const historiaComoTexto = (h: Historia) =>
  SECCIONES_HISTORIA.filter((s) => h[s.id].trim() !== '')
    .map((s) => `## ${s.titulo}\n${h[s.id].trim()}`)
    .join('\n\n')

/** Lo mínimo que hay que contar para que la estrategia tenga de dónde partir. */
export const HISTORIA_MINIMA = 200

export const historiaLista = (h: Historia) => historiaComoTexto(h).length >= HISTORIA_MINIMA
