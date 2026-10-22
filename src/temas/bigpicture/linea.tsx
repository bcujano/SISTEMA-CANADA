import type { CSSProperties } from 'react'
import { Globo } from './ilustracion'

/** Una línea gigante que llena el ancho; cada letra sube desde una máscara. */
export function Linea({ t, n, d = 0 }: { t: string; n: number; d?: number }) {
  return (
    <span className="display" style={{ '--c': n, '--d': `${d}s` } as CSSProperties}>
      <span className="sr">{t.replace('*', '')}</span>
      <span className="ln" aria-hidden>
        {[...t].map((ch, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: letras fijas de un titular
          <span className="l" style={{ '--i': i } as CSSProperties} key={i}>
            {ch === ' ' ? '\u00a0' : ch === '*' ? <Globo /> : ch}
          </span>
        ))}
      </span>
    </span>
  )
}
