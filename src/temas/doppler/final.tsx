import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { Boveda, Montanas } from './ilustraciones'

export function Preguntas() {
  return (
    <section className="dp-sec dp-estrecho" id="preguntas">
      <Revelar>
        <p className="dp-etq">Preguntas frecuentes</p>
        <h2 className="dp-h2">Lo que más nos preguntan</h2>
      </Revelar>
      {PREGUNTAS.map((x, i) => (
        <Revelar key={x.p} retraso={i * 0.05}>
          <details className="dp-det">
            <summary>
              {x.p}
              <span aria-hidden />
            </summary>
            <p>{x.r}</p>
          </details>
        </Revelar>
      ))}
    </section>
  )
}

/** Cierre: la puerta de bóveda gira detrás, las montañas suben con el scroll y el CTA brilla. */
export function Cierre() {
  return (
    <section className="dp-cierre">
      <Paralaje velocidad={0.08} className="dp-cierre-boveda">
        <Boveda />
      </Paralaje>
      <div className="dp-cierre-txt">
        <Revelar>
          <h2 className="dp-h2">
            Tu viaje <span className="dp-grad">empieza aquí</span>
          </h2>
          <p className="dp-lead">
            Crea tu cuenta y mira, con reglas oficiales, qué puertas tienes hoy.
          </p>
        </Revelar>
        <Revelar retraso={0.15} desde="zoom">
          <Link href="/ingresar" className="dp-verde" data-evento="clic_cta:doppler_final">
            Crear mi cuenta →
          </Link>
        </Revelar>
      </div>
      <Montanas className="dp-cierre-montes" />
    </section>
  )
}

export function Pie() {
  return (
    <footer className="dp-pie">
      <p className="dp-cap">
        {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
        No estamos afiliados al Gobierno de Canadá ni a IRCC.
      </p>
      <p className="dp-cap">
        <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
      </p>
    </footer>
  )
}
