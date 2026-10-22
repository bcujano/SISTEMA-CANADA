import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Revelar } from '../comun/revelar'
import { Foco } from './interactivo'
import { Arce, Destello, Visor } from './motivos'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const ENFOQUE = [
  [
    'Se presenta',
    'Es un asistente virtual automático, siempre. Si quieres, pasas con una persona.',
  ],
  ['Calcula', 'Usa tus datos y los cálculos oficiales; no inventa ni un número.'],
  ['Cita', 'Dice la fuente oficial y qué debe revisar un profesional regulado.'],
  ['Nunca falsea', 'No te ayuda a falsear información: eso cierra todas las puertas.'],
]

/** «No Too Early»: tres bloques separados por asteriscos. */
export function Asistente() {
  return (
    <section className="atl-seccion">
      <Revelar className="atl-titular">
        <span className="atl-mono atl-tenue">Tu asistente</span>
        <h2 className="atl-h2">
          Nunca es <b className="atl-cobalto">demasiado pronto</b> para hacerlo bien
        </h2>
      </Revelar>
      <div className="atl-enfoque">
        {ENFOQUE.map(([t, d], i) => (
          <Revelar key={t} retraso={i * 0.08}>
            {i > 0 && <Destello className="atl-sep" tam={22} />}
            <h3 className="atl-h3">{t}</h3>
            <p className="atl-tenue">{d}</p>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Planes() {
  return (
    <section id="planes" className="atl-seccion">
      <Revelar className="atl-titular">
        <span className="atl-mono atl-tenue">Planes</span>
        <h2 className="atl-h2">
          Menos de lo que cuesta <b className="atl-cobalto">equivocarte</b> una vez
        </h2>
      </Revelar>
      <p className="atl-cuerpo atl-tenue">
        Estamos en acceso por invitación: hoy entras sin pagar. Estos son los precios de lanzamiento
        y se avisa con tiempo antes de cobrar.
      </p>
      <Foco className="atl-planes">
        {PLANES.map((p, i) => (
          <Revelar key={p.id} retraso={i * 0.1}>
            <article className={`atl-tarjeta${p.destacado ? ' atl-dest' : ''}`} data-foco>
              <div className="atl-fila">
                <h3 className="atl-h3">{p.nombre}</h3>
                {p.destacado && <span className="atl-pastilla atl-mono">El que más se usa</span>}
              </div>
              <p className="atl-tenue">{p.para}</p>
              {p.anual === 0 ? (
                <p className="atl-precio">Gratis</p>
              ) : (
                <div>
                  <p className="atl-precio">
                    {usd(p.anual)} <span className="atl-mono atl-tenue">al año</span>
                  </p>
                  <p className="atl-tenue atl-chico">
                    ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                    {usd(ahorroAnual(p))}.
                  </p>
                </div>
              )}
              <ul className="atl-lista">
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                data-evento={`clic_cta:plan_${p.id}`}
                className={p.destacado ? 'atl-btn atl-btn-naranja' : 'atl-btn'}
              >
                {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
              </Link>
            </article>
          </Revelar>
        ))}
      </Foco>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="atl-seccion">
      <Revelar desde="zoom">
        <Visor className="atl-garantia">
          <div>
            <p className="atl-mono atl-tenue">Garantía de {VENTANA_DIAS} días</p>
            <h2 className="atl-h2">
              Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
            </h2>
            <p className="atl-tenue atl-cuerpo">
              No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
              herramienta funciona cuando la usas a fondo.
            </p>
          </div>
          <div>
            <p className="atl-mono">Para pedirla, el sistema debe mostrar que</p>
            <ul className="atl-lista">
              <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
              <li>
                Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
              </li>
              <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
            </ul>
            <Link href="/garantia" className="atl-btn">
              Leer las condiciones
            </Link>
          </div>
        </Visor>
      </Revelar>
    </section>
  )
}

/** «Updates from the unknown»: lista de filas que se llenan de azul al pasar el cursor. */
export function Preguntas() {
  return (
    <section id="preguntas" className="atl-seccion">
      <Revelar className="atl-titular">
        <span className="atl-mono atl-tenue">Preguntas frecuentes</span>
        <h2 className="atl-h2">
          Respuestas desde lo <b className="atl-cobalto">desconocido</b>
        </h2>
      </Revelar>
      <Revelar className="atl-preguntas">
        {PREGUNTAS.map((x, i) => (
          <details key={x.p}>
            <summary>
              <span className="atl-mono atl-cobalto">{String(i + 1).padStart(2, '0')}</span>
              {x.p}
              <i className="atl-mas" aria-hidden />
            </summary>
            <p className="atl-tenue">{x.r}</p>
          </details>
        ))}
      </Revelar>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="atl-seccion atl-cierre">
      <Arce className="atl-arce" />
      <Revelar>
        <h2 className="atl-h1">
          Hablemos de tu <b className="atl-cobalto">llegada</b>
        </h2>
      </Revelar>
      <Link
        href="/ingresar"
        className="atl-btn atl-btn-naranja"
        data-evento="clic_cta:atlantic_final"
      >
        Crear mi cuenta
      </Link>
    </section>
  )
}
