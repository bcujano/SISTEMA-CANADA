import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { categoriaEnEspanol } from '@/lib/rondas'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import type { DatosLanding } from '../tipos'
import './cafe.css'
import { jakarta } from './fuente'
import { Arce, Estrellas, Granos, Taza } from './ilustraciones'
import { Polaroids } from './polaroids'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

const Seccion = ({ etiqueta, texto }: { etiqueta: string; texto: string }) => (
  <div className="cf-cab">
    <p className="cf-etiqueta">{etiqueta}</p>
    <p className="cf-desc">{texto}</p>
  </div>
)

/** Álbum de recortes: papel crema, polaroids flotantes y un solo botón amarillo. */
export function LandingCafe({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  return (
    <div className={`cafe ${jakarta.variable}`}>
      <div className="cf-caja">
        <nav className="cf-nav" aria-label="Principal">
          <span className="cf-nav-izq">
            <a href="#como">Preguntas</a>
            <a href="#datos">Muro</a>
            <a href="#planes">Recursos</a>
          </span>
          <span className="cf-logo">
            <Taza className="cf-logo-taza" />
            {MARCA}
          </span>
          <span className="cf-nav-der">
            <span className="cf-buscar">Buscar rutas</span>
            <Link href="/ingresar" className="cf-ghost">
              Ingresar
            </Link>
            <Link href="/ingresar" className="cf-marigold">
              Crear cuenta
            </Link>
          </span>
        </nav>

        <header className="cf-hero">
          <Polaroids datos={datos} />
          <div className="cf-hero-centro">
            <p className="cf-valor">
              <Estrellas /> Con las reglas oficiales de Canadá
            </p>
            <h1>Tu camino a Canadá, sin inventos</h1>
            <p className="cf-sub">
              Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil y qué hacer
              primero.
            </p>
            <Link
              href="/ingresar"
              className="cf-marigold cf-grande"
              data-evento="clic_cta:cafe_hero"
            >
              Crear mi cuenta
            </Link>
            <Link href="/puntaje" className="cf-enlace">
              Calcula tu puntaje gratis
            </Link>
            <p className="cf-micro">Acceso por invitación, hoy sin cobro.</p>
          </div>
        </header>

        <section id="datos" className="cf-seccion">
          <Seccion
            etiqueta="Datos reales"
            texto="Rondas, empleadores y avisos salen de datos abiertos del Gobierno de Canadá, no de promesas."
          />
          <div className="cf-cifras">
            {[
              [miles(datos.rondasTotal), 'rondas de Express Entry registradas'],
              [miles(cifras.empleadores), 'empleadores con permiso para contratar del extranjero'],
              [miles(cifras.avisos), `avisos de empleo leídos en ${cifras.meses} meses`],
            ].map(([n, t]) => (
              <div key={t} className="cf-tarjeta cf-cifra">
                <Granos className="cf-deco" />
                <p className="cf-num">{n}</p>
                <p>{t}</p>
              </div>
            ))}
          </div>
          {datos.rondas.length > 0 && (
            <div className="cf-tarjeta cf-rondas">
              <p className="cf-etiqueta">Últimas rondas de Express Entry · IRCC</p>
              <ul>
                {datos.rondas.map((x) => (
                  <li key={x.etiqueta}>
                    <span>
                      <b>{categoriaEnEspanol(x.categoria)}</b>
                      <small>
                        {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                      </small>
                    </span>
                    <span className="cf-corte">{x.corte}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="cf-micro">
            Fuente: Datos abiertos del Gobierno de Canadá
            {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
          </p>
        </section>

        <section id="como" className="cf-seccion">
          <Seccion etiqueta="Cómo funciona" texto="Tres pasos, un solo viaje." />
          <div className="cf-tres">
            {PASOS.map((p, i) => (
              <article
                key={p.n}
                className="cf-tarjeta cf-paso"
                style={{ rotate: `${[-1, 0.6, -0.5][i]}deg` }}
              >
                <span className="cf-cinta" aria-hidden />
                <p className="cf-num cf-num-p">{p.n}</p>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cf-seccion">
          <Seccion
            etiqueta="Tu ventaja"
            texto="Un asistente que conoce tu caso y revisa todas las puertas."
          />
          <div className="cf-tarjeta cf-ventaja">
            <Arce className="cf-arce-deco" />
            <ul>
              <li>Se presenta como asistente virtual automático y puedes pasar con una persona.</li>
              <li>Usa tus datos y los cálculos oficiales; no inventa números.</li>
              <li>Cita la fuente oficial y dice qué debe revisar un profesional regulado.</li>
              <li>Nunca te ayuda a falsear información: eso cierra todas las puertas.</li>
            </ul>
          </div>
        </section>

        <section id="planes" className="cf-seccion">
          <Seccion
            etiqueta="Planes"
            texto="Hoy el acceso es por invitación y entras sin pagar. Estos son los precios de lanzamiento y se avisa con tiempo antes de cobrar."
          />
          <div className="cf-modal">
            <span className="cf-pop cf-pop-a">Rondas al día</span>
            <span className="cf-pop cf-pop-b">Mapa de caminos listo</span>
            <span className="cf-pop cf-pop-c">Empleadores por ocupación</span>
            <h3>Elige tu plan</h3>
            <div className="cf-planes">
              {PLANES.map((p) => (
                <div key={p.id} className={`cf-plan${p.destacado ? ' cf-sel' : ''}`}>
                  <p className="cf-plan-nombre">{p.nombre}</p>
                  <p className="cf-plan-precio">
                    {p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}
                  </p>
                  <p className="cf-peq">{p.para}</p>
                  {p.anual > 0 && (
                    <p className="cf-peq">
                      ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes · ahorras{' '}
                      {usd(ahorroAnual(p))} al año
                    </p>
                  )}
                  <ul>
                    {p.incluye.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link href="/ingresar" className="cf-apoyo" data-evento="clic_cta:cafe_plan">
              Empezar con mi plan
            </Link>
          </div>
        </section>

        <section className="cf-seccion">
          <Seccion
            etiqueta={`Garantía de ${VENTANA_DIAS} días`}
            texto="Si trabajas de verdad y no ves resultados, te devolvemos tu dinero. No es una garantía de visa: nadie puede prometerla."
          />
          <div className="cf-tarjeta cf-ventaja">
            <ul>
              <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
              <li>
                Trabajaste al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
              </li>
              <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
            </ul>
            <Link href="/garantia" className="cf-enlace">
              Leer las condiciones
            </Link>
          </div>
        </section>

        <section className="cf-seccion">
          <Seccion
            etiqueta="Preguntas"
            texto="Lo que más nos preguntan, con respuestas directas."
          />
          <div className="cf-tarjeta cf-faq">
            {PREGUNTAS.map((x) => (
              <details key={x.p}>
                <summary>{x.p}</summary>
                <p>{x.r}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cf-cierre">
          <Taza className="cf-cierre-taza" />
          <h2>Tu viaje empieza aquí</h2>
          <Link
            href="/ingresar"
            className="cf-marigold cf-grande"
            data-evento="clic_cta:cafe_final"
          >
            Crear mi cuenta
          </Link>
        </section>

        <footer className="cf-pie">
          <Arce className="cf-pie-arce" />
          <p>
            Herramienta de información, no asesoría migratoria ni representación legal. No estamos
            afiliados al Gobierno de Canadá ni a IRCC.
          </p>
          <p>
            <Link href="/aviso-legal">Aviso legal</Link> ·{' '}
            <Link href="/privacidad">Privacidad</Link> · {MARCA}
          </p>
        </footer>
      </div>
    </div>
  )
}
