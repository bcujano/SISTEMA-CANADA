import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { Arce, Montanas } from './ilustraciones'
import { Mural } from './mural'

export function Preguntas() {
  return (
    <section id="preguntas" className="mm-preguntas mm-c" aria-labelledby="mm-preg-t">
      <Revelar className="mm-preg-cab">
        <p className="mm-mono mm-fog">Preguntas</p>
        <h2 id="mm-preg-t" className="mm-t56">
          Lo que casi todos preguntan
        </h2>
      </Revelar>
      <div className="mm-faq">
        {PREGUNTAS.map((x, i) => (
          <Revelar key={x.p} retraso={Math.min(i, 5) * 0.05}>
            <details>
              <summary className="mm-t24">
                <span>{x.p}</span>
                <b aria-hidden className="mm-mas" />
              </summary>
              <p className="mm-fog">{x.r}</p>
            </details>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <>
      <section className="mm-cierre">
        <div className="mm-c">
          <Revelar>
            <p className="mm-mono mm-fog">¿Listo?</p>
          </Revelar>
          <Mural lineas={['Tu viaje', 'empieza aquí']} tamano={170} className="mm-mural-c" />
          <Revelar className="mm-cierre-cta">
            <Link
              href="/ingresar"
              className="mm-boton mm-boton-c"
              data-evento="clic_cta:maciej_final"
            >
              <span>Crear mi cuenta →</span>
            </Link>
            <Link href="/puntaje" className="mm-boton mm-contorno">
              <span>Calcula tu puntaje gratis</span>
            </Link>
          </Revelar>
        </div>
        <div className="mm-montes mm-montes-pie" aria-hidden>
          <Paralaje velocidad={-0.1} className="mm-pl">
            <Montanas capa="fondo" />
          </Paralaje>
          <Montanas capa="medio" />
          <Montanas capa="frente" />
        </div>
      </section>
      <footer className="mm-pie">
        <div className="mm-c">
          <Arce className="mm-arce" />
          <p className="mm-meta">
            Herramienta de información, no asesoría migratoria ni representación legal. No estamos
            afiliados al Gobierno de Canadá ni a IRCC.
          </p>
          <p className="mm-meta">
            <Link href="/aviso-legal">Aviso legal</Link> ·{' '}
            <Link href="/privacidad">Privacidad</Link> · {MARCA}
          </p>
        </div>
      </footer>
    </>
  )
}
