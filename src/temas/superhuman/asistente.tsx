import { Revelar } from '../comun/revelar'
import { caveat } from './fuente'

const REGLAS = [
  'Se presenta como asistente virtual automático y puedes pasar con una persona cuando quieras.',
  'Usa cálculos oficiales: ningún número lo inventa un modelo.',
  'Cita la fuente oficial de cada regla.',
  'Nunca te ayuda a falsear información.',
]

/** Conversación de ejemplo que se escribe sola al entrar en pantalla, junto a las reglas del asistente. */
export function Asistente() {
  return (
    <section className="s-seccion s-asistente">
      <Revelar desde="izq" className="s-asis-texto">
        <p className="s-eyebrow">Tu ventaja</p>
        <h2 className="s-h2">Un asistente que conoce tu caso y no inventa nada.</h2>
        <ul className="s-reglas">
          {REGLAS.map((r) => (
            <li key={r}>
              <span className="s-tilde" aria-hidden="true">
                ✓
              </span>
              {r}
            </li>
          ))}
        </ul>
      </Revelar>
      <Revelar desde="zoom" className="s-chat-caja">
        <div className="s-chat" aria-hidden="true">
          <p className="s-burbuja s-b1">
            Hola, soy el asistente virtual automático. Puedo pasarte con una persona cuando quieras.
          </p>
          <p className="s-burbuja s-yo s-b2">¿Cómo sé cuántos puntos tengo?</p>
          <p className="s-burbuja s-b3">
            Te lo calculo con la cuenta oficial de Express Entry y te muestro la fuente de cada
            regla.
          </p>
          <p className="s-burbuja s-b4">
            <span className="s-puntos">
              <i />
              <i />
              <i />
            </span>
          </p>
          <span className={`s-mano ${caveat.className}`}>sin inventos</span>
        </div>
      </Revelar>
    </section>
  )
}
