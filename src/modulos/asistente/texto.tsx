import type { ReactNode } from 'react'

/** Dibuja el texto del asistente (párrafos, listas, títulos y negritas) sin interpretar HTML. */
function enLinea(texto: string): ReactNode[] {
  return texto.split(/(\*\*[^*]+\*\*)/g).map((trozo, i) =>
    trozo.startsWith('**') && trozo.endsWith('**') ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: trozos de una línea fija, sin reordenar
      <strong key={i}>{trozo.slice(2, -2)}</strong>
    ) : (
      trozo
    ),
  )
}

export function TextoAsistente({ texto }: { texto: string }) {
  const bloques = texto.split(/\n{2,}/)
  return (
    <div className="space-y-3 text-sm leading-relaxed">
      {bloques.map((b, i) => {
        const lineas = b.split('\n').filter((l) => l.trim() !== '')
        const clave = `${i}-${b.slice(0, 12)}`
        if (lineas.every((l) => /^\s*[-*•]\s+/.test(l))) {
          return (
            <ul key={clave} className="list-disc space-y-1 pl-5">
              {lineas.map((l) => (
                <li key={l}>{enLinea(l.replace(/^\s*[-*•]\s+/, ''))}</li>
              ))}
            </ul>
          )
        }
        if (/^#{1,4}\s/.test(b)) {
          return (
            <p key={clave} className="font-display text-base font-semibold">
              {enLinea(b.replace(/^#{1,4}\s+/, ''))}
            </p>
          )
        }
        return (
          <p key={clave} className="whitespace-pre-line">
            {enLinea(lineas.join('\n'))}
          </p>
        )
      })}
    </div>
  )
}
