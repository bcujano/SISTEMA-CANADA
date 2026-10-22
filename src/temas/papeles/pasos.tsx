import { Avion, CAPAS_MONTE, Historia, Puertas, Sendero } from './ilustraciones'
import { Recorrido } from './recorrido'

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    c: 'pa-bub',
    Ilu: Historia,
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
    c: 'pa-mat',
    Ilu: Puertas,
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    c: 'pa-bon',
    Ilu: Sendero,
  },
]

export function Pasos() {
  return (
    <section id="como" className="pa-pasos" aria-label="Tres pasos">
      <Recorrido>
        <div className="pa-reco-fijo">
          <svg
            viewBox="0 0 1200 300"
            className="pa-fondo-montes"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d={CAPAS_MONTE[1]?.d} fill="#8584bd" opacity=".55" />
          </svg>
          <svg
            viewBox="0 0 1200 300"
            className="pa-fondo-montes pa-fm2"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d={CAPAS_MONTE[0]?.d} fill="#ac4f98" opacity=".35" />
          </svg>
          <div className="pa-carril">
            <div className="pa-reco-titulo">
              <h2 className="pa-h2">
                <span className="pa-y">Tres</span>
                <span className="pa-b">pasos</span>
              </h2>
              <p className="pa-mono pa-bone">Sigue bajando: el camino se mueve contigo.</p>
            </div>
            {PASOS.map((p, i) => (
              <article
                key={p.n}
                className={`pa-paso ${p.c}`}
                style={{ '--giro': `${i % 2 ? 2 : -2}deg` } as never}
              >
                <span className="pa-num" aria-hidden>
                  {p.n}
                </span>
                <p.Ilu />
                <p className="pa-mono pa-etiqueta">Paso {p.n}</p>
                <h3 className="pa-h3">{p.t}</h3>
                <p className="pa-mono">{p.d}</p>
              </article>
            ))}
          </div>
          <div className="pa-linea-reco" aria-hidden>
            <span className="pa-linea-prog" />
            <Avion className="pa-avion-reco" />
          </div>
        </div>
      </Recorrido>
    </section>
  )
}
