import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Contador } from '../comun/contador'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { Hoja3D } from './hoja'
import { Montanas } from './montanas'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const VENTAJAS = [
  [
    'Asistente virtual automático',
    'Conoce tu caso, se presenta como asistente virtual automático y puedes pasar con una persona cuando quieras.',
  ],
  ['Cálculos oficiales', 'No inventa números: cada cifra trae su cuenta.'],
  ['Fuente y fecha', 'Cita la fuente oficial y su fecha en cada regla.'],
  ['Estrategia, no trampa', 'Estrategia agresiva sí; ayudarte a falsear información, nunca.'],
]

export function Asistente() {
  return (
    <section className="oz-asistente" id="producto">
      <Revelar desde="izq" className="oz-as-txt">
        <p className="oz-etq">Tu asistente</p>
        <h2 className="oz-h2 oz-grande">Más que una lista: un asistente que conoce tu caso.</h2>
        <ul className="oz-lista">
          {VENTAJAS.map(([t, d]) => (
            <li key={t}>
              <p className="oz-etq">{t}</p>
              <p className="oz-cuerpo oz-s">{d}</p>
            </li>
          ))}
        </ul>
      </Revelar>
      <Revelar desde="der" className="oz-chat" retraso={0.1}>
        <p className="oz-etq oz-chat-cab">
          <span className="oz-vivo" aria-hidden /> Asistente virtual automático
        </p>
        <p className="oz-burbuja oz-b1">
          Hola. Soy un asistente virtual automático. Si prefieres, te paso con una persona.
        </p>
        <p className="oz-burbuja oz-yo oz-b2">¿Qué puertas tengo con mi perfil?</p>
        <p className="oz-burbuja oz-b3">
          Te muestro cada vía con la regla oficial y su fecha de verificación, y el cálculo paso a
          paso.
        </p>
        <p className="oz-burbuja oz-b4" aria-hidden>
          <i /> <i /> <i />
        </p>
        <div className="oz-chat-in" aria-hidden>
          <span>Escribe tu pregunta</span>
          <b>Enviar</b>
        </div>
        <div className="oz-chat-hoja" aria-hidden>
          <Hoja3D id="oz-chat" />
        </div>
      </Revelar>
    </section>
  )
}

export function Planes() {
  return (
    <section className="oz-seccion oz-planes-s" id="planes">
      <Revelar>
        <p className="oz-etq">Modelos</p>
        <h2 className="oz-h2">Planes</h2>
        <p className="oz-cuerpo oz-s oz-intro">
          Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se
          avisa con tiempo antes de cobrar.
        </p>
      </Revelar>
      <div className="oz-planes">
        {PLANES.map((p, i) => (
          <Revelar key={p.id} retraso={i * 0.12} desde="zoom">
            <article className={`oz-plan oz-tilt${p.destacado ? ' oz-dest' : ''}`}>
              <div className="oz-plan-hoja" aria-hidden>
                <svg viewBox="0 0 100 100">
                  <title>Hoja</title>
                  <path d="M50 3 L57 21 L67 14 L64 37 L84 28 L78 45 L97 47 L80 62 L86 71 L56 66 L56 94 L44 94 L44 66 L14 71 L20 62 L3 47 L22 45 L16 28 L36 37 L33 14 L43 21 Z" />
                </svg>
              </div>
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
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="oz-garantia">
      <Paralaje velocidad={0.05} className="oz-monte">
        <Montanas />
      </Paralaje>
      <div className="oz-garantia-in">
        <Revelar>
          <p className="oz-etq">Garantía</p>
          <p className="oz-gigante oz-dias">
            <Contador valor={VENTANA_DIAS} />
            <span> días</span>
          </p>
          <p className="oz-cuerpo">
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero. No es una garantía
            de visa: nadie puede prometerla.
          </p>
        </Revelar>
        <ol className="oz-hitos">
          {[
            'Completaste tu perfil y tu mapa, sin datos pendientes.',
            `Trabajaste al menos ${DIAS_ACTIVOS_MIN} de los ${VENTANA_DIAS} días.`,
            `Contactaste a ${CONTACTOS_MIN} empleadores o más, en varias provincias.`,
          ].map((t, i) => (
            <Revelar como="li" key={t} retraso={i * 0.15} desde="der">
              <span className="oz-hito-n">{i + 1}</span>
              <p className="oz-cuerpo oz-s">{t}</p>
            </Revelar>
          ))}
        </ol>
        <Link href="/garantia" className="oz-btn oz-contorno">
          Leer las condiciones
        </Link>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="oz-seccion oz-pregs">
      <Revelar>
        <p className="oz-etq">Resumen y dudas</p>
        <h2 className="oz-h2">Preguntas</h2>
      </Revelar>
      <div className="oz-faq">
        {PREGUNTAS.map((q, i) => (
          <Revelar key={q.p} retraso={(i % 4) * 0.06}>
            <details>
              <summary>
                <span className="oz-etq">{String(i + 1).padStart(2, '0')}</span>
                {q.p}
                <b aria-hidden>+</b>
              </summary>
              <p className="oz-cuerpo oz-s">{q.r}</p>
            </details>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="oz-cierre" id="contacto">
      <div className="oz-cierre-hoja" aria-hidden>
        <Hoja3D id="oz-fin" />
      </div>
      <Revelar>
        <h2 className="oz-h2 oz-grande oz-fin-h">Tu camino a Canadá empieza hoy.</h2>
        <div className="oz-botones oz-centro">
          <Link href="/ingresar" className="oz-btn oz-lleno" data-evento="clic_cta:oryzo_cierre">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="oz-btn oz-contorno">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </Revelar>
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
