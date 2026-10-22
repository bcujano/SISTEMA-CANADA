import { Arce, MapaRuta, Taza } from './ilustraciones'

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

/** Escena pegajosa: al bajar, la taza se llena y los tres pasos corren de lado, como un riel. */
export function Tramo() {
  return (
    <section id="como" className="cf-tramo">
      <div className="cf-pega">
        <div className="cf-tramo-cab">
          <p className="cf-etiqueta">Cómo funciona</p>
          <h2>Tres pasos, un solo viaje</h2>
        </div>
        <div className="cf-riel">
          {PASOS.map((p, i) => (
            <article key={p.n} className="cf-paso" style={{ '--i': i } as React.CSSProperties}>
              <span className="cf-cinta-adh" aria-hidden />
              <p className="cf-paso-n">{p.n}</p>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              {i === 0 && <Taza className="cf-paso-ilu" />}
              {i === 1 && <MapaRuta className="cf-paso-ilu cf-mapa" />}
              {i === 2 && <Arce className="cf-paso-ilu cf-giro" />}
            </article>
          ))}
        </div>
        <div className="cf-barra" aria-hidden>
          <span />
        </div>
      </div>
    </section>
  )
}
