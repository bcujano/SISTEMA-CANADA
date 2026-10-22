import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import type { DatosLanding } from '../tipos'
import { PASOS, PanelRondas, Rutas } from './datos'
import { inter, mono } from './fuente'
import './maciej.css'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

function Arce({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M12 1.5l2.2 4.3 2.5-1-1 5 3.3-2.6.6 2.4 3.4-.5-1.6 3.4 1.6 1-5.2 4.6.7 2.2-5-.9.2 4.1h-1.4l.2-4.1-5 .9.7-2.2L2.2 15l1.6-1-1.6-3.4 3.4.5.6-2.4 3.3 2.6-1-5 2.5 1z" />
    </svg>
  )
}

/** Galería de medianoche: lienzo oscuro, interfaz plana y un único mural de color en el titular. */
export function LandingMaciej({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`maciej ${inter.variable} ${mono.variable}`}>
      <div className="mm-caja">
        <nav className="mm-nav" aria-label="Principal">
          <span className="mm-nombre">{MARCA}</span>
          <span className="mm-fog mm-desc">Galería de rutas a Canadá</span>
          <span className="mm-enlaces">
            <a href="#rutas" className="mm-activo">
              Rutas
            </a>
            <a href="#planes">Planes</a>
            <a href="#preguntas">Preguntas</a>
            <Link href="/ingresar">Ingresar</Link>
          </span>
        </nav>

        <header className="mm-hero">
          <h1 className="mm-mural">
            <span>Canadá,</span> <span>paso a paso</span>
          </h1>
          <p className="mm-sr">Tu camino a Canadá, con las reglas oficiales y sin inventos.</p>
          <section className="mm-tarjeta mm-bio">
            <p className="mm-fog mm-t14">Hola</p>
            <p className="mm-t20">
              Tu camino a Canadá, con las reglas oficiales y sin inventos. Descubre cuántos puntos
              tienes hoy, qué puertas se abren para tu perfil, también las poco comunes, y qué hacer
              primero.
            </p>
          </section>
          <div className="mm-acciones">
            <span className="mm-abierto">
              <i aria-hidden /> Abierto · acceso por invitación
            </span>
            <Link href="/ingresar" className="mm-boton" data-evento="clic_cta:maciej_hero">
              Crear mi cuenta →
            </Link>
            <Link href="/puntaje" className="mm-boton mm-contorno">
              Calcula tu puntaje gratis
            </Link>
          </div>
        </header>

        <section id="rutas" className="mm-seccion">
          <h2 className="mm-t36">Rutas destacadas</h2>
          <Rutas datos={datos} />
          <PanelRondas datos={datos} />
        </section>

        <section className="mm-seccion">
          <h2 className="mm-t36">Cómo funciona</h2>
          <div className="mm-rutas mm-tres">
            {PASOS.map((p) => (
              <article key={p.n} className="mm-tarjeta mm-ruta">
                <span className="mm-mono mm-fog">{p.n}</span>
                <h3 className="mm-t28">{p.t}</h3>
                <p className="mm-fog">{p.d}</p>
                <ul className="mm-tags">
                  {p.tags.map((x) => (
                    <li key={x} className="mm-mono">
                      ○ {x}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mm-seccion mm-sobre">
          <div>
            <p className="mm-mono mm-fog">Sobre</p>
            <h2 className="mm-t36">Un asistente que conoce tu caso y revisa todas las puertas</h2>
          </div>
          <ul className="mm-t20 mm-lista">
            <li>Se presenta como asistente virtual automático y puedes pasar con una persona.</li>
            <li>Usa tus datos y los cálculos oficiales; no inventa números.</li>
            <li>Cita la fuente oficial y dice qué debe revisar un profesional regulado.</li>
            <li>Nunca te ayuda a falsear información: eso cierra todas las puertas.</li>
          </ul>
        </section>

        <section id="planes" className="mm-seccion">
          <h2 className="mm-t36">Planes</h2>
          <p className="mm-fog mm-t20">
            Hoy el acceso es por invitación y entras sin pagar. Estos son los precios de lanzamiento
            y se avisa con tiempo antes de cobrar.
          </p>
          <div className="mm-rutas mm-dos">
            {PLANES.map((p) => (
              <article key={p.id} className="mm-tarjeta mm-ruta">
                <span className="mm-mono mm-fog">
                  {p.destacado ? '○ el que más se usa' : '○ base'}
                </span>
                <h3 className="mm-t36">{p.nombre}</h3>
                <p className="mm-fog mm-t20">{p.para}</p>
                <p className="mm-t28">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
                {p.anual > 0 && (
                  <p className="mm-meta">
                    ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes · ahorras{' '}
                    {usd(ahorroAnual(p))} pagando al año
                  </p>
                )}
                <ul className="mm-lista">
                  {p.incluye.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <Link href="/ingresar" className="mm-boton" data-evento={`clic_cta:plan_${p.id}`}>
                  {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'} →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mm-seccion mm-sobre">
          <div>
            <p className="mm-mono mm-fog">Garantía de {VENTANA_DIAS} días</p>
            <h2 className="mm-t36">
              Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
            </h2>
            <p className="mm-fog">No es una garantía de visa: nadie puede prometerla.</p>
          </div>
          <ul className="mm-t20 mm-lista">
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
            <li>
              <Link href="/garantia" className="mm-enlace">
                Leer las condiciones
              </Link>
            </li>
          </ul>
        </section>

        <section id="preguntas" className="mm-seccion">
          <h2 className="mm-t36">Preguntas</h2>
          <div className="mm-faq">
            {PREGUNTAS.map((x) => (
              <details key={x.p}>
                <summary className="mm-t20">{x.p}</summary>
                <p className="mm-fog">{x.r}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mm-cierre">
          <Arce className="mm-arce" />
          <h2 className="mm-t36">Tu viaje empieza aquí</h2>
          <Link href="/ingresar" className="mm-boton" data-evento="clic_cta:maciej_final">
            Crear mi cuenta →
          </Link>
        </section>

        <footer className="mm-pie">
          <p className="mm-meta">
            Herramienta de información, no asesoría migratoria ni representación legal. No estamos
            afiliados al Gobierno de Canadá ni a IRCC.
          </p>
          <p className="mm-meta">
            <Link href="/aviso-legal">Aviso legal</Link> ·{' '}
            <Link href="/privacidad">Privacidad</Link> · {MARCA}
          </p>
        </footer>
      </div>
    </div>
  )
}
