import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { CAPAS_MONTE, Hoja, Montanas } from './ilustraciones'
import { Mascota } from './mascota'

export function Preguntas() {
  return (
    <section className="pa-preg" id="preguntas">
      <div className="pa-preg-izq">
        <Revelar como="h2" className="pa-h2">
          <span className="pa-fire">Preguntas</span>
          <span className="pa-lila">frecuentes</span>
        </Revelar>
        <Mascota className="pa-preg-mascota" />
      </div>
      <div className="pa-acordeon">
        {PREGUNTAS.map((x, i) => (
          <Revelar key={x.p} retraso={i * 0.04}>
            <details className="pa-det">
              <summary className="pa-resumen">
                <span className="pa-idx" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{x.p}</span>
                <span className="pa-mas" aria-hidden />
              </summary>
              <p className="pa-mono">{x.r}</p>
            </details>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Final() {
  return (
    <section className="pa-final">
      <div className="pa-final-cielo" aria-hidden>
        {[8, 24, 41, 63, 79, 92].map((x, i) => (
          <Hoja key={x} color={i % 2 ? '#f9cc73' : '#f9f5f2'} className="pa-cae" />
        ))}
      </div>
      <Revelar>
        <h2 className="pa-titular pa-chico">
          <span className="pa-bone">Tu viaje</span>
          <span className="pa-y">empieza aquí</span>
        </h2>
      </Revelar>
      <Link
        href="/ingresar"
        className="pa-boton pa-crema pa-grande"
        data-evento="clic_cta:papeles_final"
      >
        <span>Crear mi cuenta</span>
      </Link>
      <Paralaje velocidad={0.08} className="pa-montes-caja">
        <Montanas>
          {CAPAS_MONTE.map((c) => (
            <path
              key={c.c}
              d={c.d}
              fill={c.c}
              stroke="#000"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          ))}
        </Montanas>
      </Paralaje>
      <Mascota className="pa-final-mascota" />
    </section>
  )
}

export function Pie() {
  return (
    <footer className="pa-pie">
      <p className="pa-mono">
        {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
        No estamos afiliados al Gobierno de Canadá ni a IRCC.
      </p>
      <p className="pa-mono">
        <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
      </p>
    </footer>
  )
}
