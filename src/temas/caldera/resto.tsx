import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Contador } from '../comun/contador'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { Arce, Paisaje, Sello } from './motivos'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

/** El asistente: bloque violeta con una conversación que se escribe en bucle. */
export function Asistente() {
  const puntos = [
    'Se presenta siempre como asistente virtual automático y puedes pasar con una persona cuando quieras.',
    'Usa tus datos y los cálculos oficiales; no inventa números.',
    'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
    'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
  ]
  return (
    <section className="c-seccion" id="asistente">
      <div className="c-asistente">
        <span className="c-ht-blanco" aria-hidden />
        <Revelar desde="izq" className="c-asistente-txt">
          <p className="c-tag c-sulfur">Tu ventaja</p>
          <h2 className="c-h2 c-blanco">Un asistente que conoce tu caso</h2>
          <ul className="c-lista">
            {puntos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Revelar>
        <div className="c-chat" aria-hidden>
          <p className="c-burbuja c-b1">Hola, soy el asistente virtual automático de {MARCA}.</p>
          <p className="c-burbuja c-b2 c-yo">¿Puedo hablar con una persona?</p>
          <p className="c-burbuja c-b3">Claro, cuando quieras te paso con una persona.</p>
          <p className="c-burbuja c-b4">Tu cálculo sale de las reglas oficiales, con su fuente.</p>
        </div>
      </div>
    </section>
  )
}

/** Paisaje de montañas en capas con parallax y la promesa en grande. */
export function Cordillera() {
  return (
    <section className="c-paisaje" aria-label="Con las reglas oficiales">
      <div className="c-sol-g" aria-hidden />
      <Paralaje velocidad={0.12} className="c-paisaje-capas">
        <Paisaje />
      </Paralaje>
      <Revelar className="c-paisaje-txt">
        <h2 className="c-display c-display-m">
          Con las reglas
          <br />
          <span className="c-display-e">oficiales</span> y sin inventos.
        </h2>
      </Revelar>
    </section>
  )
}

export function Planes() {
  return (
    <section className="c-seccion" id="planes">
      <Revelar className="c-planes-cab">
        <h2 className="c-h2">Planes</h2>
        <p className="c-sub">
          Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se
          avisa con tiempo antes de cobrar.
        </p>
      </Revelar>
      <div className="c-dos">
        {PLANES.map((p, i) => (
          <Revelar key={p.id} retraso={i * 0.12} desde={i ? 'der' : 'izq'}>
            <article className={`c-tarjeta c-glow c-plan ${p.destacado ? 'c-ember' : 'c-lima'}`}>
              {p.destacado && <span className="c-ht-blanco" aria-hidden />}
              <p className="c-tag c-sulfur">{p.destacado ? 'El que más se usa' : 'Para empezar'}</p>
              <h3 className="c-h3">{p.nombre}</h3>
              <p>{p.para}</p>
              <p className="c-precio">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
              {p.anual > 0 && (
                <p>
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                  {usd(ahorroAnual(p))}.
                </p>
              )}
              <ul className="c-lista">
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                data-evento={`clic_cta:caldera_plan_${p.id}`}
                className={`c-boton ${p.destacado ? 'c-boton-obs' : 'c-boton-ember'}`}
              >
                {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
              </Link>
            </article>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

/** Garantía: tres anillos con las cifras reales de las condiciones. */
export function Garantia() {
  const aros = [
    { n: VENTANA_DIAS, t: 'días de ventana para pedirla' },
    { n: DIAS_ACTIVOS_MIN, t: `días de trabajo en tu perfil, de ${VENTANA_DIAS}` },
    { n: CONTACTOS_MIN, t: 'empleadores contactados, en varias provincias' },
  ]
  return (
    <section className="c-seccion c-garantia">
      <Revelar className="c-garantia-cab">
        <p className="c-tag c-sulfur">Garantía de {VENTANA_DIAS} días</p>
        <h2 className="c-h2">
          Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
        </h2>
        <p className="c-sub">
          No es una garantía de visa: nadie puede prometerla. Es una garantía de que la herramienta
          funciona cuando la usas a fondo. Para pedirla, el sistema debe mostrar también que
          completaste tu perfil y tu mapa, sin datos pendientes.
        </p>
      </Revelar>
      <div className="c-aros">
        {aros.map((a, i) => (
          <Revelar key={a.t} desde="zoom" retraso={i * 0.12} className="c-aro">
            <span className="c-aro-n c-cifra">
              <Contador valor={a.n} />
            </span>
            <span>{a.t}</span>
          </Revelar>
        ))}
      </div>
      <Link href="/garantia" className="c-enlace">
        Leer las condiciones
      </Link>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="c-seccion c-preguntas" id="preguntas">
      <Revelar>
        <h2 className="c-h2">Preguntas</h2>
      </Revelar>
      <div className="c-faq">
        {PREGUNTAS.map((x) => (
          <Revelar key={x.p}>
            <details className="c-det">
              <summary>
                <span>{x.p}</span>
                <i aria-hidden />
              </summary>
              <p>{x.r}</p>
            </details>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="c-oscura" id="cierre">
      <div className="mq c-mq-grande" aria-hidden>
        <div className="mq-pista" style={{ '--mq-t': '40s' } as React.CSSProperties}>
          <span>RUTA · CANADÁ · RUTA · CANADÁ · RUTA · CANADÁ · </span>
          <span>RUTA · CANADÁ · RUTA · CANADÁ · RUTA · CANADÁ · </span>
        </div>
      </div>
      <Sello texto="TU CAMINO A CANADÁ · SIN INVENTOS · " />
      <Arce className="c-arce" />
      <Revelar>
        <h2 className="c-display c-display-m c-blanco">
          Tu viaje
          <br />
          empieza <span className="c-display-e">aquí</span>
        </h2>
      </Revelar>
      <form action="/ingresar" method="get" className="c-form">
        <input
          type="email"
          name="correo"
          autoComplete="email"
          placeholder="Tu correo"
          aria-label="Tu correo"
          className="c-input"
        />
        <button
          type="submit"
          className="c-boton c-boton-ember"
          data-evento="clic_cta:caldera_final"
        >
          Crear mi cuenta
        </button>
      </form>
      <footer className="c-pie">
        <p>
          {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
          No estamos afiliados al Gobierno de Canadá ni a IRCC.
        </p>
        <p>
          <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
        </p>
      </footer>
    </section>
  )
}
