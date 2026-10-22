import { Revelar } from '../comun/revelar'
import { RecorridoPasos } from './cliente'
import { Icono } from './ilustracion'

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

const VENTAJAS = [
  {
    i: 'chat' as const,
    t: 'Asistente virtual automático',
    d: 'Conoce tu caso y puedes pasar con una persona cuando quieras.',
  },
  {
    i: 'sello' as const,
    t: 'Cálculos oficiales',
    d: 'Usa tus datos y las tablas oficiales; no inventa números.',
  },
  {
    i: 'mapa' as const,
    t: 'Fuente a la vista',
    d: 'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  },
  {
    i: 'escudo' as const,
    t: 'Nada de falsear',
    d: 'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
  },
]

export function Pasos() {
  return (
    <section id="como" className="seccion papel">
      <div className="ancho">
        <Revelar>
          <p className="mono-etq">[ 02 · Cómo funciona ]</p>
          <h2 className="h2">Tres pasos, un solo viaje</h2>
        </Revelar>
        <RecorridoPasos pasos={PASOS} />
      </div>
    </section>
  )
}

export function Asistente() {
  return (
    <section className="seccion oscura asistente">
      <div className="ancho asist-cols">
        <div>
          <Revelar>
            <p className="mono-etq claro">[ 03 · Tu ventaja ]</p>
            <h2 className="h2">Un asistente que conoce tu caso y revisa todas las puertas</h2>
          </Revelar>
          <Revelar className="chat" desde="izq">
            <p className="burbuja bot" style={{ ['--i' as string]: 0 }}>
              Hola, soy el asistente virtual automático de Ruta Canadá. Puedes pasar con una persona
              cuando quieras.
            </p>
            <p className="burbuja yo" style={{ ['--i' as string]: 1 }}>
              ¿Cuántos puntos tengo?
            </p>
            <p className="burbuja bot" style={{ ['--i' as string]: 2 }}>
              Lo calculo con tus datos y las tablas oficiales, sin inventar números, y te muestro la
              fuente.
            </p>
          </Revelar>
        </div>
        <div className="orbita">
          <span className="anillo" aria-hidden />
          <ul className="circulos">
            {VENTAJAS.map((v, k) => (
              <Revelar como="li" desde="zoom" retraso={k * 0.12} key={v.t}>
                <span className="disco">
                  <Icono n={v.i} />
                </span>
                <div>
                  <h3>{v.t}</h3>
                  <p>{v.d}</p>
                </div>
              </Revelar>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
