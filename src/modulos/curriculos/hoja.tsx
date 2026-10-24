import type { Variante } from '@/lib/curriculo/esquema'
import { fechaCorta } from '@/lib/curriculo/markdown'
import type { Contacto, Trayectoria } from '@/lib/curriculo/trayectoria'

type Idioma = 'en' | 'fr' | 'es'
const T: Record<Idioma, Record<string, string>> = {
  en: {
    res: 'Professional summary',
    exp: 'Experience',
    hab: 'Skills',
    form: 'Education',
    idi: 'Languages',
    hoy: 'Present',
  },
  fr: {
    res: 'Profil professionnel',
    exp: 'Expérience',
    hab: 'Compétences',
    form: 'Formation',
    idi: 'Langues',
    hoy: 'Présent',
  },
  es: {
    res: 'Perfil profesional',
    exp: 'Experiencia',
    hab: 'Habilidades',
    form: 'Formación',
    idi: 'Idiomas',
    hoy: 'Actual',
  },
}

/** La hoja del currículo, lista para imprimir o guardar como PDF: blanco y negro, una columna, formato canadiense. */
export function HojaCurriculo({
  v,
  t,
  c,
  idioma,
}: {
  v: Variante
  t: Trayectoria
  c: Contacto
  idioma: Idioma
}) {
  const L = T[idioma]
  const contacto = [c.ciudad, c.correo, c.telefono, c.enlace].filter(Boolean).join(' · ')
  const puestos = [...t.puestos]
    .sort((a, b) => (b.desde || '').localeCompare(a.desde || ''))
    .map((p) => ({ p, frases: v.puestos.find((x) => x.puesto_id === p.id)?.frases ?? [] }))
    .filter((x) => x.frases.length > 0)
  const titulo = 'mt-5 border-b border-neutral-300 pb-1 text-xs font-bold tracking-widest uppercase'
  return (
    <article className="cv-hoja mx-auto max-w-[8.5in] bg-white p-8 text-[13px] leading-relaxed text-neutral-900 shadow-tarjeta print:max-w-none print:p-0 print:shadow-none">
      <h1 className="text-2xl font-bold">{c.nombre || 'Tu nombre'}</h1>
      <p className="font-semibold">{v.titulo_objetivo}</p>
      {contacto && <p className="text-neutral-600">{contacto}</p>}
      <h2 className={titulo}>{L.res}</h2>
      <p className="mt-2">{v.resumen}</p>
      {v.habilidades.length > 0 && (
        <>
          <h2 className={titulo}>{L.hab}</h2>
          <p className="mt-2">{v.habilidades.join(' · ')}</p>
        </>
      )}
      <h2 className={titulo}>{L.exp}</h2>
      {puestos.map(({ p, frases }) => (
        <section key={p.id} className="mt-3 break-inside-avoid">
          <div className="flex flex-wrap justify-between gap-x-4">
            <p className="font-semibold">
              {p.cargo} — {p.empresa}
              {p.lugar ? `, ${p.lugar}` : ''}
            </p>
            <p className="text-neutral-600">
              {fechaCorta(p.desde, idioma)} – {p.hasta ? fechaCorta(p.hasta, idioma) : L.hoy}
            </p>
          </div>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            {frases.map((f) => (
              <li key={f.texto}>{f.texto}</li>
            ))}
          </ul>
        </section>
      ))}
      {t.formacion.trim() && (
        <>
          <h2 className={titulo}>{L.form}</h2>
          <p className="mt-2 whitespace-pre-line">{t.formacion.trim()}</p>
        </>
      )}
      {t.idiomas.trim() && (
        <>
          <h2 className={titulo}>{L.idi}</h2>
          <p className="mt-2 whitespace-pre-line">{t.idiomas.trim()}</p>
        </>
      )}
    </article>
  )
}
