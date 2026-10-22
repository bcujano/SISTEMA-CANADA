import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const VENTAJAS = [
  'Un asistente que conoce tu caso. Se presenta como asistente virtual automático y puedes pasar con una persona cuando quieras.',
  'Usa los cálculos oficiales y no inventa números: cada cifra trae su cuenta.',
  'Cita la fuente oficial y su fecha en cada regla.',
  'Estrategia agresiva sí; ayudarte a falsear información, nunca.',
]

export function Ventaja() {
  return (
    <section className="oz-seccion" id="producto">
      <h2 className="oz-h2">Tu ventaja</h2>
      <ul className="oz-lista">
        {VENTAJAS.map((v) => (
          <li key={v} className="oz-cuerpo">
            {v}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Planes() {
  return (
    <section className="oz-seccion" id="planes">
      <h2 className="oz-h2">Planes</h2>
      <p className="oz-cuerpo oz-s">
        Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se avisa
        con tiempo antes de cobrar.
      </p>
      <div className="oz-planes">
        {PLANES.map((p) => (
          <article key={p.id} className="oz-plan">
            <h3 className="oz-h3">{p.nombre}</h3>
            <p className="oz-cuerpo oz-s">{p.para}</p>
            <p className="oz-num">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
            {p.anual > 0 && (
              <p className="oz-etq">
                ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes · ahorras{' '}
                {usd(ahorroAnual(p))}
              </p>
            )}
            <ul className="oz-puntos">
              {p.incluye.map((x) => (
                <li key={x} className="oz-cuerpo oz-s">
                  {x}
                </li>
              ))}
            </ul>
            <Link
              href="/ingresar"
              data-evento={`clic_cta:oryzo_plan_${p.id}`}
              className={`oz-btn ${p.destacado ? 'oz-lleno' : 'oz-contorno'}`}
            >
              {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="oz-seccion">
      <h2 className="oz-h2">Garantía de {VENTANA_DIAS} días</h2>
      <p className="oz-cuerpo">
        Si trabajas de verdad y no ves resultados, te devolvemos tu dinero. No es una garantía de
        visa: nadie puede prometerla.
      </p>
      <ul className="oz-puntos">
        <li className="oz-cuerpo oz-s">Completaste tu perfil y tu mapa, sin datos pendientes.</li>
        <li className="oz-cuerpo oz-s">
          Trabajaste al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
        </li>
        <li className="oz-cuerpo oz-s">
          Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.
        </li>
      </ul>
      <Link href="/garantia" className="oz-btn oz-contorno">
        Leer las condiciones
      </Link>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="oz-seccion">
      <h2 className="oz-h2">Preguntas</h2>
      <div className="oz-faq">
        {PREGUNTAS.map((q) => (
          <details key={q.p}>
            <summary>{q.p}</summary>
            <p className="oz-cuerpo oz-s">{q.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="oz-seccion oz-cierre" id="contacto">
      <h2 className="oz-h2 oz-grande">Tu camino a Canadá empieza hoy.</h2>
      <div className="oz-botones">
        <Link href="/ingresar" className="oz-btn oz-lleno" data-evento="clic_cta:oryzo_cierre">
          Crear mi cuenta
        </Link>
        <Link href="/puntaje" className="oz-btn oz-contorno">
          Calcula tu puntaje gratis
        </Link>
      </div>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="oz-pie">
      <p className="oz-etq">
        Herramienta de información, no asesoría migratoria ni representación legal. No estamos
        afiliados al Gobierno de Canadá ni a IRCC.
      </p>
      <p className="oz-etq">
        <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link> ·{' '}
        <Link href="/" className="oz-credito">
          Estudio {MARCA}
        </Link>
      </p>
    </footer>
  )
}
