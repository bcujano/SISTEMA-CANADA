import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Revelar } from '../comun/revelar'
import { HojaOrbita, Montanas } from './adornos'

export function Preguntas() {
  return (
    <section className="da-preguntas" id="preguntas">
      <Revelar className="da-preguntas-cab">
        <p className="da-etq">Preguntas</p>
        <h2 className="da-h2">Lo que todos preguntan.</h2>
      </Revelar>
      <Revelar desde="zoom" className="da-faq-visual">
        <HojaOrbita />
      </Revelar>
      <div className="da-faq">
        {PREGUNTAS.map((q, i) => (
          <Revelar key={q.p} retraso={i * 0.05}>
            <details>
              <summary>
                <span>{q.p}</span>
                <svg width="22" height="22" viewBox="-11 -11 22 22" aria-hidden="true">
                  <polygon
                    points="0,-8 7,6 -7,6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </summary>
              <p className="da-cuerpo da-sec">{q.r}</p>
            </details>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="da-cierre">
      <Montanas />
      <Revelar className="da-cierre-in">
        <h2 className="da-h1">Empieza hoy.</h2>
        <p className="da-cuerpo">Tu camino a Canadá, con las reglas oficiales y sin inventos.</p>
        <div className="da-acciones">
          <Link href="/ingresar" className="da-pildora" data-evento="clic_cta:dala_cierre">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="da-enlace">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </Revelar>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="da-pie">
      <p className="da-cuerpo da-sec">
        {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
        No estamos afiliados al Gobierno de Canadá ni a IRCC.
      </p>
      <p>
        <Link href="/aviso-legal" className="da-enlace">
          Aviso legal
        </Link>
        <Link href="/privacidad" className="da-enlace">
          Privacidad
        </Link>
      </p>
    </footer>
  )
}
