import { MARCA } from '@/lib/marca'
import { Revelar } from '../comun/revelar'
import { Mascota } from './mascota'

const BURBUJAS = [
  'Usa tus datos y los cálculos oficiales; no inventa números.',
  'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
]

export function Asistente() {
  return (
    <section className="pa-asist" id="asistente">
      <div className="pa-asist-izq">
        <Revelar como="h2" className="pa-h2">
          <span className="pa-ink">Tu</span>
          <span className="pa-fire">ventaja</span>
        </Revelar>
        <Revelar retraso={0.1}>
          <p className="pa-mono pa-asist-p">
            Un asistente que te acompaña con tu caso, sin humo y sin atajos.
          </p>
        </Revelar>
      </div>
      <div className="pa-chat" role="log" aria-label="Ejemplo de conversación con el asistente">
        <div className="pa-chat-cab">
          <span className="pa-avatar" aria-hidden>
            <Mascota />
          </span>
          <span className="pa-mono">
            <strong>Asistente de {MARCA}</strong>
            <br />
            asistente virtual automático
          </span>
          <span className="pa-vivo-punto" aria-hidden />
        </div>
        <Revelar desde="izq" className="pa-burbuja pa-b-izq">
          <p className="pa-mono">
            Hola, soy un asistente virtual automático. Se presenta siempre así y puedes pasar con
            una persona cuando quieras.
          </p>
        </Revelar>
        {BURBUJAS.map((t, i) => (
          <Revelar
            key={t}
            desde={i % 2 ? 'izq' : 'der'}
            retraso={0.05}
            className={`pa-burbuja ${i % 2 ? 'pa-b-izq' : 'pa-b-der'}`}
          >
            <p className="pa-mono">{t}</p>
          </Revelar>
        ))}
        <div className="pa-escribe" aria-hidden>
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  )
}
