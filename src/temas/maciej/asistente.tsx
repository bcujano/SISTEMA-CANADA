import { MARCA } from '@/lib/marca'
import { Revelar } from '../comun/revelar'
import { MapaRuta } from './ilustraciones'

const REGLAS = [
  'Se presenta como asistente virtual automático y puedes pasar con una persona cuando quieras.',
  'Usa tus datos y los cálculos oficiales; no inventa números.',
  'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
]

/** Embebido a todo ancho: una ventana con el mapa de la ruta y una conversación que se repite. */
export function Asistente() {
  return (
    <section className="mm-asis mm-c" aria-labelledby="mm-asis-t">
      <Revelar>
        <p className="mm-mono mm-fog">Sobre el asistente</p>
        <h2 id="mm-asis-t" className="mm-t56">
          Un asistente que conoce tu caso y revisa todas las puertas
        </h2>
      </Revelar>
      <Revelar desde="zoom" className="mm-ventana">
        <div className="mm-ventana-bar" aria-hidden>
          <i />
          <i />
          <i />
          <span className="mm-mono mm-fog">{MARCA} · asistente</span>
        </div>
        <div className="mm-ventana-cuerpo">
          <MapaRuta />
          <div className="mm-chat" aria-hidden>
            <p className="mm-burbuja mm-b1">
              Hola, soy el asistente virtual automático de {MARCA}. Puedes pasar con una persona
              cuando quieras.
            </p>
            <p className="mm-burbuja mm-b2 mm-yo">¿Qué puertas tengo?</p>
            <p className="mm-burbuja mm-b3">
              Te las muestro con la regla oficial y la fecha en que se verificó.
            </p>
            <p className="mm-burbuja mm-b4 mm-escribe">
              <i />
              <i />
              <i />
            </p>
          </div>
        </div>
      </Revelar>
      <ul className="mm-reglas">
        {REGLAS.map((r, i) => (
          <Revelar como="li" key={r} retraso={i * 0.08} className="mm-regla mm-spot">
            <span className="mm-mono mm-fog">0{i + 1}</span>
            <p className="mm-t20">{r}</p>
          </Revelar>
        ))}
      </ul>
    </section>
  )
}
