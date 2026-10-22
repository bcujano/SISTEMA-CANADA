import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Apoyo } from './apoyo'
import { Arce, Granos, Montanas, Ola, Taza } from './ilustraciones'

const CHAT = [
  [
    'bot',
    'Hola, soy el asistente virtual automático de Ruta Canadá. Puedes pasar con una persona cuando quieras.',
  ],
  ['yo', '¿Qué puertas tengo con mi perfil?'],
  [
    'bot',
    'Uso tus datos y los cálculos oficiales; no invento números. Te digo la fuente de cada regla.',
  ],
  [
    'bot',
    'Y si algo exige a un profesional regulado, te lo aviso. Nunca te ayudo a falsear información.',
  ],
]

export function Asistente() {
  return (
    <section className="cf-asistente">
      <Ola className="cf-ola cf-ola-arriba cf-ola-crema" />
      <div className="cf-ancho cf-dos">
        <Revelar desde="izq" className="cf-asist-texto">
          <p className="cf-etiqueta cf-claro">Tu ventaja</p>
          <h2>Un asistente que conoce tu caso</h2>
          <p className="cf-desc">
            Revisa todas las puertas con tus datos, cita la fuente oficial y te dice con franqueza
            cuándo una vía no aplica.
          </p>
          <Arce className="cf-asist-arce cf-giro" />
        </Revelar>
        <div className="cf-chat" data-entra>
          {CHAT.map(([q, t], i) => (
            <p
              key={t}
              className={`cf-burbuja cf-b-${q}`}
              style={{ '--i': i } as React.CSSProperties}
            >
              {t}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Planes({ datos }: { datos: DatosLanding }) {
  const r = datos.rondas[0]
  const avisos = [
    r
      ? `Ronda de ${categoriaEnEspanol(r.categoria)}: corte ${r.corte}`
      : `${miles(datos.rondasTotal)} rondas al día`,
    `${miles(datos.cifras.empleadores)} empleadores por ocupación`,
    'Mapa de caminos listo',
  ]
  return (
    <section id="planes" className="cf-planes-sec">
      <div className="cf-ancho">
        <Revelar className="cf-cab">
          <p className="cf-etiqueta">Planes</p>
          <h2>Elige cómo quieres avanzar</h2>
          <p className="cf-desc">
            Hoy el acceso es por invitación y entras sin pagar. Estos son los precios de
            lanzamiento.
          </p>
        </Revelar>
        <Revelar desde="zoom">
          <Apoyo avisos={avisos} />
        </Revelar>
      </div>
    </section>
  )
}

export function Garantia() {
  const cond = [
    'Completaste tu perfil y tu mapa, sin datos pendientes.',
    `Trabajaste al menos ${DIAS_ACTIVOS_MIN} de los ${VENTANA_DIAS} días.`,
    `Contactaste a ${CONTACTOS_MIN} empleadores o más, en varias provincias.`,
  ]
  return (
    <section className="cf-garantia">
      <div className="cf-ancho cf-dos">
        <Revelar desde="der" className="cf-sello">
          <div className="cf-sello-in">
            <Granos className="cf-sello-g" />
            <b>{VENTANA_DIAS}</b>
            <span>días</span>
          </div>
        </Revelar>
        <Revelar>
          <p className="cf-etiqueta">Garantía de {VENTANA_DIAS} días</p>
          <h2>Si trabajas de verdad, no pierdes</h2>
          <p className="cf-desc">
            Si no ves resultados, te devolvemos tu dinero. No es una garantía de visa: nadie puede
            prometerla.
          </p>
          <ul className="cf-lista">
            {cond.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <Link href="/garantia" className="cf-enlace">
            Leer las condiciones
          </Link>
        </Revelar>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="cf-faq-sec">
      <div className="cf-ancho cf-faq-grid">
        <Revelar className="cf-faq-cab">
          <p className="cf-etiqueta">Preguntas</p>
          <h2>Lo que más nos preguntan</h2>
          <Taza className="cf-faq-taza" />
        </Revelar>
        <div className="cf-faq">
          {PREGUNTAS.map((x, i) => (
            <Revelar key={x.p} retraso={i * 0.05}>
              <details>
                <summary>{x.p}</summary>
                <p>{x.r}</p>
              </details>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="cf-cierre">
      <Montanas className="cf-ola cf-mont-arriba" />
      <div className="cf-cierre-in">
        <Taza className="cf-cierre-taza" />
        <h2>Tu viaje empieza aquí</h2>
        <Link
          href="/ingresar"
          className="cf-marigold cf-grande cf-oscuro"
          data-evento="clic_cta:cafe_final"
        >
          Crear mi cuenta
        </Link>
      </div>
      <footer className="cf-pie">
        <p>
          Herramienta de información, no asesoría migratoria ni representación legal. No estamos
          afiliados al Gobierno de Canadá ni a IRCC.
        </p>
        <p>
          <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>{' '}
          · {MARCA}
        </p>
      </footer>
    </section>
  )
}
