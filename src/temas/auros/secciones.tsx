import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Arce } from './diagrama'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

function Planes() {
  return (
    <section className="a-seccion" id="planes">
      <p className="a-etiqueta">Planes</p>
      <h2 className="a-h2">Menos de lo que cuesta equivocarte una sola vez.</h2>
      <p className="a-sub a-izq">
        Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se avisa
        con tiempo antes de cobrar.
      </p>
      <div className="a-dos">
        {PLANES.map((p) => (
          <article key={p.id} className={`a-tarjeta a-plan${p.destacado ? ' a-plan-sel' : ''}`}>
            <p className="a-etiqueta-chica">{p.destacado ? 'El que más se usa' : 'Para empezar'}</p>
            <h3 className="a-h3">{p.nombre}</h3>
            <p>{p.para}</p>
            {p.anual === 0 ? (
              <p className="a-cifra a-cifra-med">Gratis</p>
            ) : (
              <>
                <p className="a-cifra a-cifra-med">
                  {usd(p.anual)} <span className="a-nota">al año</span>
                </p>
                <p className="a-nota">
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                  {usd(ahorroAnual(p))}.
                </p>
              </>
            )}
            <ul className="a-lista">
              {p.incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              href="/ingresar"
              data-evento={`clic_cta:auros_plan_${p.id}`}
              className={`a-boton ${p.destacado ? 'a-boton-aurora' : 'a-boton-borde'}`}
            >
              {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

function Garantia() {
  return (
    <section className="a-seccion">
      <div className="a-hundido a-garantia">
        <div>
          <p className="a-etiqueta">Garantía de {VENTANA_DIAS} días</p>
          <h2 className="a-h2">
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
          </h2>
          <p>
            No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
            herramienta funciona cuando la usas a fondo.
          </p>
        </div>
        <div>
          <p className="a-realce">Para pedirla, el sistema debe mostrar que:</p>
          <ul className="a-lista">
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
          </ul>
          <Link href="/garantia" className="a-boton a-boton-borde">
            Leer las condiciones
          </Link>
        </div>
      </div>
    </section>
  )
}

function Preguntas() {
  return (
    <section className="a-seccion" id="preguntas">
      <p className="a-etiqueta">Preguntas frecuentes</p>
      <div className="a-preguntas">
        {PREGUNTAS.map((x) => (
          <details key={x.p}>
            <summary>{x.p}</summary>
            <p>{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function SeccionesFinales() {
  return (
    <>
      <Planes />
      <Garantia />
      <Preguntas />
    </>
  )
}

export function Cierre() {
  return (
    <section className="a-seccion a-cierre">
      <p className="a-cinetico" aria-hidden="true">
        <span>Aterriza</span>
      </p>
      <h2 className="a-display a-display-med">Empieza hoy. Aterriza con un plan.</h2>
      <div className="a-botones">
        <Link
          href="/ingresar"
          className="a-boton a-boton-aurora"
          data-evento="clic_cta:auros_cierre"
        >
          Crear mi cuenta
        </Link>
        <Link href="/puntaje" className="a-boton a-boton-borde">
          Calcula tu puntaje gratis
        </Link>
      </div>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="a-pie">
      <div className="a-pie-int">
        <p className="a-logo">
          <Arce className="a-logo-arce" />
          {MARCA}
        </p>
        <p className="a-nota">
          Herramienta de información, no asesoría migratoria ni representación legal. No estamos
          afiliados al Gobierno de Canadá ni a IRCC.
        </p>
        <p className="a-pie-enlaces">
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/privacidad">Privacidad</Link>
        </p>
      </div>
    </footer>
  )
}
