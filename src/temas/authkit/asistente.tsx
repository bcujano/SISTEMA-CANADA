import { MARCA } from '@/lib/marca'
import { Revelar } from '../comun/revelar'
import { VENTAJAS } from './datos'
import { Eyebrow } from './heroe'

/** El asistente: una conversación que aparece mensaje a mensaje y las reglas que respeta. */
export function Asistente() {
  return (
    <section className="seccion" id="asistente">
      <Revelar>
        <Eyebrow>Tu asistente</Eyebrow>
        <h2 className="h-sec">Un asistente que dice la verdad</h2>
      </Revelar>
      <div className="asis">
        <Revelar desde="izq" className="cristal chat">
          <div className="chat-cab">
            <i className="chat-pto" />
            <b>Asistente de {MARCA}</b>
            <small>asistente virtual automático</small>
          </div>
          <div className="burbuja a" style={{ '--n': 0 } as React.CSSProperties}>
            Hola, soy el asistente virtual automático de {MARCA}. Si prefieres, te paso con una
            persona cuando quieras.
          </div>
          <div className="burbuja u" style={{ '--n': 1 } as React.CSSProperties}>
            ¿Cuántos puntos me faltan?
          </div>
          <div className="burbuja a" style={{ '--n': 2 } as React.CSSProperties}>
            Lo calculo con tus datos y las reglas oficiales, sin inventar números. Te muestro la
            fuente de IRCC y qué debe revisar un profesional regulado.
          </div>
          <div className="burbuja a escribe" style={{ '--n': 3 } as React.CSSProperties}>
            <i />
            <i />
            <i />
          </div>
        </Revelar>
        <ul className="asis-lista">
          {VENTAJAS.map((v, i) => (
            <Revelar como="li" key={v} desde="der" retraso={i * 0.1} className="cristal asis-it">
              <span className="mono-s">0{i + 1}</span>
              <p>{v}</p>
            </Revelar>
          ))}
        </ul>
      </div>
    </section>
  )
}
