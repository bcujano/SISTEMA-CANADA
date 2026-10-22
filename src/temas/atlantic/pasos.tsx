import { Revelar } from '../comun/revelar'
import { Destello, Retrato } from './motivos'

const PASOS = [
  {
    n: 1 as const,
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    n: 2 as const,
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    n: 3 as const,
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

/** «Meet the pioneers»: retratos grandes alternados, con destello azul al pasar el cursor. */
export function Pasos() {
  return (
    <section id="como" className="atl-seccion">
      <Revelar className="atl-titular">
        <span className="atl-mono atl-tenue">Cómo funciona</span>
        <h2 className="atl-h2">
          Tres pasos para convertir lo <b className="atl-cobalto">desconocido</b> en tu siguiente
          capítulo
        </h2>
      </Revelar>
      <div className="atl-pioneros">
        {PASOS.map((p) => (
          <Revelar key={p.n} desde={p.n % 2 ? 'izq' : 'der'} className="atl-pionero">
            <div className="atl-retrato-caja">
              <Retrato n={p.n} />
              <Destello className="atl-flash" tam={72} />
            </div>
            <div>
              <p className="atl-mono atl-cobalto">Paso 0{p.n}</p>
              <h3 className="atl-h3">{p.t}</h3>
              <p className="atl-cita">{p.d}</p>
            </div>
          </Revelar>
        ))}
      </div>
    </section>
  )
}
