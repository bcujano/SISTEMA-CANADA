import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import { Arce } from './foto'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

export function Planes() {
  return (
    <section className="s-seccion" id="planes">
      <Revelar className="s-cab">
        <h2 className="s-h2">Menos de lo que cuesta equivocarte una sola vez.</h2>
        <p className="s-sub s-izq">
          Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se
          avisa con tiempo antes de cobrar.
        </p>
      </Revelar>
      <div className="s-dos">
        {PLANES.map((p, k) => (
          <Revelar key={p.id} retraso={k * 0.12} desde={k ? 'der' : 'izq'}>
            <article className="s-plan" data-sel={p.destacado ?? false}>
              {p.destacado && <p className="s-etiqueta-sel">El que más se usa</p>}
              <h3 className="s-h3">{p.nombre}</h3>
              <p>{p.para}</p>
              {p.anual === 0 ? (
                <p className="s-cifra s-cifra-med">Gratis</p>
              ) : (
                <>
                  <p className="s-cifra s-cifra-med">
                    {usd(p.anual)} <span className="s-mini">al año</span>
                  </p>
                  <p className="s-mini">
                    ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                    {usd(ahorroAnual(p))}.
                  </p>
                </>
              )}
              <ul className="s-lista">
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                data-evento={`clic_cta:superhuman_plan_${p.id}`}
                className={p.destacado ? 's-boton' : 's-boton-lila'}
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

export function Garantia() {
  const frac = DIAS_ACTIVOS_MIN / VENTANA_DIAS
  return (
    <section className="s-seccion">
      <Revelar className="s-garantia">
        <svg className="s-aro" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="50" className="s-aro-fondo" />
          <circle
            cx="60"
            cy="60"
            r="50"
            className="s-aro-arco"
            pathLength="100"
            style={{ '--f': Math.round(frac * 100) } as React.CSSProperties}
          />
          <text x="60" y="58" textAnchor="middle" className="s-aro-n">
            {DIAS_ACTIVOS_MIN}/{VENTANA_DIAS}
          </text>
          <text x="60" y="76" textAnchor="middle" className="s-aro-t">
            días
          </text>
        </svg>
        <div>
          <p className="s-mini">Garantía de {VENTANA_DIAS} días</p>
          <h2 className="s-h2">
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
          </h2>
          <p>
            No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
            herramienta funciona cuando la usas a fondo.
          </p>
          <p className="s-fuerte s-sep">Para pedirla, el sistema debe mostrar que:</p>
          <ul className="s-lista">
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>
              Contactaste a <Contador valor={CONTACTOS_MIN} /> empleadores o más, en varias
              provincias.
            </li>
          </ul>
          <Link href="/garantia" className="s-violeta">
            Más información
          </Link>
        </div>
      </Revelar>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="s-seccion s-faq" id="preguntas">
      <Revelar>
        <h2 className="s-h2">Preguntas frecuentes</h2>
      </Revelar>
      <div className="s-preguntas">
        {PREGUNTAS.map((x, k) => (
          <Revelar key={x.p} retraso={Math.min(k, 4) * 0.05}>
            <details>
              <summary>{x.p}</summary>
              <p>{x.r}</p>
            </details>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

/** Banda de degradados que respiran, con el cierre y sus botones. */
export function Atmosfera() {
  return (
    <section className="s-atmosfera">
      <span className="s-mancha s-mancha-1" aria-hidden="true" />
      <span className="s-mancha s-mancha-2" aria-hidden="true" />
      <span className="s-mancha s-mancha-3" aria-hidden="true" />
      <Revelar className="s-atm-int">
        <h2 className="s-h2">Empieza hoy. Aterriza con un plan.</h2>
        <div className="s-botones">
          <Link href="/ingresar" className="s-boton" data-evento="clic_cta:superhuman_cierre">
            Crear mi cuenta <span aria-hidden="true">→</span>
          </Link>
          <Link href="/puntaje" className="s-boton-lila">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </Revelar>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="s-pie">
      <div className="s-pie-int">
        <div>
          <p className="s-logo">
            <Arce className="s-logo-arce" />
            {MARCA}
          </p>
          <p>Tu camino a Canadá, con las reglas oficiales y sin inventos.</p>
        </div>
        <div>
          <p className="s-pie-t">Producto</p>
          <a href="#pasos">Cómo funciona</a>
          <a href="#suite">Herramientas</a>
          <a href="#datos">Datos</a>
        </div>
        <div>
          <p className="s-pie-t">Empezar</p>
          <Link href="/ingresar">Crear mi cuenta</Link>
          <Link href="/puntaje">Calcula tu puntaje</Link>
          <a href="#planes">Planes</a>
        </div>
        <div>
          <p className="s-pie-t">Legal</p>
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/privacidad">Privacidad</Link>
        </div>
      </div>
      <p className="s-pie-marca" aria-hidden="true">
        {MARCA}
      </p>
      <p className="s-pie-aviso">
        Herramienta de información, no asesoría migratoria ni representación legal. No estamos
        afiliados al Gobierno de Canadá ni a IRCC.
      </p>
    </footer>
  )
}
