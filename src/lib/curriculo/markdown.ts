import type { Variante } from './esquema'
import type { Contacto, Trayectoria } from './trayectoria'

const MESES: Record<IdiomaMes, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: [
    'janv.',
    'févr.',
    'mars',
    'avr.',
    'mai',
    'juin',
    'juil.',
    'août',
    'sept.',
    'oct.',
    'nov.',
    'déc.',
  ],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
}
type IdiomaMes = 'en' | 'fr' | 'es'
const ACTUAL: Record<IdiomaMes, string> = { en: 'Present', fr: 'Présent', es: 'Actual' }
const TITULOS: Record<IdiomaMes, Record<string, string>> = {
  en: {
    resumen: 'Professional summary',
    exp: 'Experience',
    hab: 'Skills',
    form: 'Education',
    idi: 'Languages',
  },
  fr: {
    resumen: 'Profil professionnel',
    exp: 'Expérience',
    hab: 'Compétences',
    form: 'Formation',
    idi: 'Langues',
  },
  es: {
    resumen: 'Perfil profesional',
    exp: 'Experiencia',
    hab: 'Habilidades',
    form: 'Formación',
    idi: 'Idiomas',
  },
}

export function fechaCorta(aaaamm: string, idioma: IdiomaMes) {
  const [a, m] = aaaamm.split('-')
  return a && m ? `${MESES[idioma][Number(m) - 1]} ${a}` : ''
}

/** Un currículo de una variante: los hechos salen de la trayectoria; las frases, ya verificadas. */
export function curriculoAMarkdown(
  v: Variante,
  t: Trayectoria,
  c: Contacto,
  idioma: IdiomaMes = 'en',
): string {
  const T = TITULOS[idioma]
  const contacto = [c.ciudad, c.correo, c.telefono, c.enlace].filter(Boolean).join(' · ')
  const out = [`# ${c.nombre || ' '}`.trimEnd(), `**${v.titulo_objetivo}**`, contacto, '']
  out.push(`## ${T.resumen}`, v.resumen, '')
  if (v.habilidades.length) out.push(`## ${T.hab}`, v.habilidades.join(' · '), '')
  out.push(`## ${T.exp}`)
  const orden = [...t.puestos].sort((a, b) => (b.desde || '').localeCompare(a.desde || ''))
  for (const p of orden) {
    const armado = v.puestos.find((x) => x.puesto_id === p.id)
    if (!armado || armado.frases.length === 0) continue
    const fechas = `${fechaCorta(p.desde, idioma)} – ${p.hasta ? fechaCorta(p.hasta, idioma) : ACTUAL[idioma]}`
    out.push(`### ${p.cargo} — ${p.empresa}${p.lugar ? `, ${p.lugar}` : ''}`, `_${fechas}_`)
    out.push(...armado.frases.map((f) => `- ${f.texto}`), '')
  }
  if (t.formacion.trim()) out.push(`## ${T.form}`, t.formacion.trim(), '')
  if (t.idiomas.trim()) out.push(`## ${T.idi}`, t.idiomas.trim(), '')
  return `${out
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()}\n`
}
