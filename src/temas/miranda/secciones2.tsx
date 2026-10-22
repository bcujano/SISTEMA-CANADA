import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import { Arce, Estrella } from './ilustraciones'
import { Hoja, SelloGiro } from './sello'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const TELEGRAMA = [
  'Se presenta siempre como asistente virtual automático.',
  'Puedes pasar con una persona cuando quieras.',
  'Usa tus datos y los cálculos oficiales; no inventa números.',
  'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
]

/** El asistente como telegrama: tiras de papel que se «teclean» una tras otra. */
export function Ventaja() {
  return (
    <section className="m-ventaja">
      <p className="m-gotica" aria-hidden>
        Verdad
      </p>
      <div>
        <h2 className="m-sec">
          <Estrella className="m-estrella" /> Tu ventaja
        </h2>
        <h3 className="m-h3">Un asistente que conoce tu caso y revisa todas las puertas</h3>
        <ul className="m-telegrama">
          {TELEGRAMA.map((t, i) => (
            <Revelar como="li" key={t} desde="izq" retraso={i * 0.14}>
              <span className="m-tecla">{t}</span>
            </Revelar>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Planes() {
  return (
    <section className="m-planes" id="planes">
      <Revelar>
        <h2 className="m-h2">Planes</h2>
        <p className="m-lead">
          Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se
          avisa con tiempo antes de cobrar.
        </p>
      </Revelar>
      <div className="m-dos">
        {PLANES.map((p, i) => (
          <Revelar key={p.id} desde={i ? 'der' : 'izq'} className="m-caja-w">
            <article className={`m-caja${p.destacado ? ' m-caja-d' : ''}`}>
              <h3 className="m-h3">
                {p.nombre} {p.destacado && <Estrella className="m-estrella" />}
              </h3>
              <p>{p.para}</p>
              <p className="m-precio">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
              {p.anual > 0 && (
                <p>
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                  {usd(ahorroAnual(p))}.
                </p>
              )}
              <ul className="m-lista">
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                className="m-boton"
                data-evento={`clic_cta:miranda_plan_${p.id}`}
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

/** Garantía: el sello se estampa con un golpe al entrar en pantalla. */
export function Garantia() {
  return (
    <section className="m-garantia">
      <Revelar desde="zoom" className="m-estampa">
        <SelloGiro id="m-g1" hoja={false} texto="GARANTÍA · FUNCIONA SI LO USAS A FONDO · " />
        <p className="m-estampa-n">
          <Contador valor={VENTANA_DIAS} />
          <small>días</small>
        </p>
      </Revelar>
      <div className="m-garantia-t">
        <h2 className="m-h2">Garantía de {VENTANA_DIAS} días</h2>
        <h3 className="m-h3">
          Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
        </h3>
        <p>
          No es una garantía de visa: nadie puede prometerla. Es una garantía de que la herramienta
          funciona cuando la usas a fondo.
        </p>
        <p>Para pedirla, el sistema debe mostrar que:</p>
        <ul className="m-lista">
          <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
          <li>
            Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
          </li>
          <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
        </ul>
        <Link href="/garantia" className="m-enlace">
          Leer las condiciones
        </Link>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="m-preguntas" id="preguntas">
      <Revelar>
        <h2 className="m-h2">Preguntas</h2>
      </Revelar>
      <div className="m-faq">
        {PREGUNTAS.map((x) => (
          <details key={x.p}>
            <summary>
              {x.p}
              <span className="m-mas" aria-hidden />
            </summary>
            <p>{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/** Cierre negro con hojas de arce que caen en bucle y el sello postal de la firma. */
export function Cierre() {
  return (
    <section className="m-cierre">
      <div className="m-hojas" aria-hidden>
        {Array.from({ length: 9 }, (_, i) => i).map((i) => (
          <span
            key={`h${i}`}
            style={{
              left: `${6 + i * 11}%`,
              animationDelay: `${-i * 2.3}s`,
              animationDuration: `${16 + (i % 4) * 3}s`,
            }}
          >
            <Hoja />
          </span>
        ))}
      </div>
      <Revelar className="m-cierre-in">
        <h2 className="m-h2">Tu viaje empieza aquí</h2>
        <p className="m-lead">
          Abre tu cuenta y deja que el sistema haga la cuenta con las reglas oficiales.
        </p>
        <Link
          href="/ingresar"
          className="m-boton m-boton-claro"
          data-evento="clic_cta:miranda_final"
        >
          Crear mi cuenta
        </Link>
      </Revelar>
      <p className="m-firma">{MARCA}</p>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="m-pie">
      <div>
        <Arce />
        <p>
          {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
        </p>
      </div>
      <div>
        <p>No estamos afiliados al Gobierno de Canadá ni a IRCC.</p>
        <p>
          <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
        </p>
      </div>
    </footer>
  )
}
