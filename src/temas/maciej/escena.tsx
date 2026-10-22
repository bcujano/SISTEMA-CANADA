import type { CSSProperties } from 'react'
import { PASOS } from './datos'
import { IconoPaso } from './ilustraciones'

const LETRAS = ['C', 'A', 'M', 'I', 'N', 'O']
const TINTAS = ['#e0443e', '#f2c230', '#3cae5c', '#2f6fe0', '#ee7fb2', '#ff8a2b']

/** Escena pegajosa: la palabra gigante se enciende letra a letra y las tarjetas cruzan en horizontal. */
export function Escena() {
  return (
    <section id="pasos" className="mm-escena" data-escena aria-labelledby="mm-pasos-t">
      <div className="mm-escena-in">
        <div className="mm-escena-cab">
          <h2 id="mm-pasos-t" className="mm-mono mm-fog">
            Cómo funciona · tres pasos
          </h2>
        </div>
        <div className="mm-palabra" aria-hidden>
          {LETRAS.map((l, i) => (
            <span key={l} style={{ '--i': i, '--c': TINTAS[i] } as CSSProperties}>
              {l}
            </span>
          ))}
        </div>
        <div className="mm-pista-h">
          {PASOS.map((p, i) => (
            <article key={p.n} className="mm-tarjeta mm-spot mm-paso">
              <span className="mm-mono mm-fog">{p.n}</span>
              <IconoPaso n={i as 0 | 1 | 2} />
              <h3 className="mm-t36">{p.t}</h3>
              <p className="mm-fog">{p.d}</p>
              <ul className="mm-tags">
                {p.tags.map((x) => (
                  <li key={x} className="mm-mono">
                    ○ {x}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mm-avance" aria-hidden>
          <i />
        </div>
      </div>
    </section>
  )
}
