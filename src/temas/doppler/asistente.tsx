import { MARCA } from '@/lib/marca'
import { Revelar } from '../comun/revelar'
import { Asterisco } from './cabecera'

const CHAT = [
  {
    de: 'bot',
    t: `Hola, soy el asistente virtual automático de ${MARCA}. Puedes pasar con una persona cuando quieras.`,
  },
  { de: 'yo', t: '¿Cuántos puntos tengo hoy?' },
  {
    de: 'bot',
    t: 'Lo calculo con tus datos y las tablas oficiales, sin inventar números. Te dejo la fuente de IRCC.',
  },
  { de: 'yo', t: '¿Y si pongo experiencia que no tuve?' },
  {
    de: 'bot',
    t: 'No te ayudo a falsear información: cierra todas las puertas. Mejor te muestro lo que sí puedes mejorar.',
  },
]

const PORQUE = [
  {
    t: 'Un asistente que conoce tu caso',
    d: 'Se presenta como asistente virtual automático y puedes pasar con una persona cuando quieras.',
  },
  {
    t: 'Cálculos oficiales',
    d: 'Usa tus datos y las tablas oficiales; no inventa números y cita la fuente.',
  },
  {
    t: 'Siempre honesto',
    d: 'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
  },
]

/** «Por qué elegir»: lista a la izquierda y un chat que se escribe solo a la derecha. */
export function Asistente() {
  return (
    <section className="dp-sec dp-asis" id="por-que">
      <div className="dp-asis-izq">
        <Revelar>
          <p className="dp-etq">Tu ventaja</p>
          <h2 className="dp-h2">Por qué elegir {MARCA}</h2>
        </Revelar>
        <ul>
          {PORQUE.map((x, i) => (
            <Revelar como="li" key={x.t} retraso={i * 0.12} desde="izq">
              <Asterisco className="dp-ast" />
              <div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            </Revelar>
          ))}
        </ul>
      </div>
      <Revelar desde="der" className="dp-chat-ext">
        <div className="dp-chat" role="img" aria-label="Ejemplo de conversación con el asistente">
          <div className="dp-chat-cab">
            <Asterisco className="dp-ast" />
            <p>Asistente virtual automático</p>
            <span className="dp-punto" />
          </div>
          <div className="dp-chat-cuerpo">
            {CHAT.map((m, i) => (
              <p key={m.t} className={`dp-msg ${m.de}`} style={{ '--i': i } as React.CSSProperties}>
                {m.t}
              </p>
            ))}
            <p className="dp-escribe" aria-hidden>
              <i />
              <i />
              <i />
            </p>
          </div>
        </div>
      </Revelar>
    </section>
  )
}
