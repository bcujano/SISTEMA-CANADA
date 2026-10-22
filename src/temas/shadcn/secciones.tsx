import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { VENTAJAS } from './datos'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

export function Ventaja() {
  return (
    <section className="seccion">
      <p className="cap">Tu ventaja</p>
      <h2>Un asistente que conoce tu caso y revisa todas las puertas</h2>
      <div className="rejilla dos">
        {VENTAJAS.map((v) => (
          <div key={v} className="tarjeta">
            <p>{v}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Planes() {
  return (
    <section className="seccion" id="planes">
      <p className="cap">Planes</p>
      <h2>Menos de lo que cuesta equivocarte una sola vez</h2>
      <p className="sub">
        Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se avisa
        con tiempo antes de cobrar.
      </p>
      <div className="rejilla dos">
        {PLANES.map((p) => (
          <div key={p.id} className="tarjeta">
            <div className="fila">
              <h3>{p.nombre}</h3>
              {p.destacado && <span className="badge b-solido">El que más se usa</span>}
            </div>
            <p className="nota">{p.para}</p>
            {p.anual === 0 ? (
              <p className="valor">Gratis</p>
            ) : (
              <>
                <p className="valor">
                  {usd(p.anual)} <small>al año</small>
                </p>
                <p className="nota">
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                  {usd(ahorroAnual(p))}.
                </p>
              </>
            )}
            <ul className="lista">
              {p.incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              href="/ingresar"
              data-evento={`clic_cta:plan_${p.id}`}
              className={`btn ${p.destacado ? 'btn-pri' : 'btn-con'}`}
            >
              {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="seccion">
      <div className="tarjeta rejilla dos">
        <div>
          <p className="cap">Garantía de {VENTANA_DIAS} días</p>
          <h2>Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.</h2>
          <p className="nota">
            No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
            herramienta funciona cuando la usas a fondo.
          </p>
        </div>
        <div>
          <p className="r-t">Para pedirla, el sistema debe mostrar que:</p>
          <ul className="lista">
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
          </ul>
          <Link href="/garantia" className="btn btn-sec">
            Leer las condiciones
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="seccion">
      <p className="cap">Preguntas frecuentes</p>
      <div className="tarjeta faq">
        {PREGUNTAS.map((x) => (
          <details key={x.p}>
            <summary>{x.p}</summary>
            <p className="nota">{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
