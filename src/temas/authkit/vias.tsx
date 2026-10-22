import { Revelar } from '../comun/revelar'
import { Foco } from './foco'
import { VIAS } from './iconos'

const AYUDA: Record<string, string> = {
  'Express Entry': 'Tu puntaje, los cortes de cada ronda y qué subir primero.',
  Provincias: 'Programas de nominación y qué pide cada provincia.',
  Estudio: 'Permiso de estudio y el camino que abre después.',
  Trabajo: 'Ofertas, permisos y empleadores que ya contrataron afuera.',
  Francés: 'Vías francófonas con ventajas propias.',
  'Poco comunes': 'Pilotos y nichos que casi nadie mira.',
}

/** Seis vías como bento de tarjetas con brillo que sigue al mouse. */
export function Vias() {
  return (
    <section className="seccion" id="vias">
      <Revelar>
        <h2 className="h-sec">Seis vías para llegar a Canadá</h2>
        <p className="medio centro">Una sola cuenta, todas las puertas con su regla y su fecha.</p>
      </Revelar>
      <ol className="bento">
        {VIAS.map((v, i) => (
          <Revelar como="li" key={v.t} retraso={(i % 3) * 0.1} className={`bento-${i}`}>
            <Foco className="cristal bento-c">
              <span className="circulo">{v.i}</span>
              <b className="g-t">{v.t}</b>
              <small>{v.d}</small>
              <p className="medio">{AYUDA[v.t]}</p>
            </Foco>
          </Revelar>
        ))}
      </ol>
    </section>
  )
}
