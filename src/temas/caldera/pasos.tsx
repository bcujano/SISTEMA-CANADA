import { Revelar } from '../comun/revelar'
import { IlusHistoria, IlusPuertas, IlusRuta } from './motivos'

export const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    ilus: <IlusHistoria />,
    clase: 'c-p-lima',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés, pilotos y las vías poco comunes, con las reglas oficiales y su fecha.',
    ilus: <IlusPuertas />,
    clase: 'c-p-plasma',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    ilus: <IlusRuta />,
    clase: 'c-p-ember',
  },
]

/** Escena pegajosa: mientras bajas, la pista avanza hacia el lado y pasan los tres pasos. */
export function Pasos() {
  return (
    <section className="c-scena" id="como" aria-label="Tres pasos">
      <div className="c-scena-fijo">
        <div className="c-scena-cab">
          <p className="c-tag c-sulfur">Cómo funciona</p>
          <h2 className="c-h2">Tres pasos, un solo viaje</h2>
        </div>
        <div className="c-pista">
          {PASOS.map((p) => (
            <article key={p.n} className={`c-panel ${p.clase}`}>
              <p className="c-num">{p.n}</p>
              <div className="c-panel-ilus">{p.ilus}</div>
              <h3 className="c-h3">{p.t}</h3>
              <p>{p.d}</p>
            </article>
          ))}
        </div>
        <div className="c-avance" aria-hidden>
          <span />
        </div>
      </div>
    </section>
  )
}

/** Cinta con las vías que revisamos, inclinada, en banda obsidiana. */
export function Vias({ lista }: { lista: string[] }) {
  const fila = lista.map((v) => (
    <span key={v} className="c-via">
      {v} <i aria-hidden>✦</i>
    </span>
  ))
  return (
    <section className="c-banda" aria-label="Vías que revisamos">
      <div className="mq" style={{ '--mq-t': '28s' } as React.CSSProperties}>
        <div className="mq-pista">
          <div className="c-via-fila">{fila}</div>
          <div className="c-via-fila" aria-hidden>
            {fila}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Titulo({ texto }: { texto: string }) {
  return <Revelar className="c-h2">{texto}</Revelar>
}
