import Link from 'next/link'
import { fechaLarga } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Icono } from './ilustracion'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    i: 'lista' as const,
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
    i: 'mapa' as const,
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    i: 'reloj' as const,
  },
]

const VENTAJAS = [
  {
    i: 'chat' as const,
    t: 'Asistente virtual automático',
    d: 'Conoce tu caso y puedes pasar con una persona cuando quieras.',
  },
  {
    i: 'sello' as const,
    t: 'Cálculos oficiales',
    d: 'Usa tus datos y las tablas oficiales; no inventa números.',
  },
  {
    i: 'mapa' as const,
    t: 'Fuente a la vista',
    d: 'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  },
  {
    i: 'escudo' as const,
    t: 'Nada de falsear',
    d: 'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
  },
]

export function Pasos() {
  return (
    <section id="como" className="seccion rejilla-puntos">
      <div className="ancho">
        <p className="mono-etq">[ 02 · Cómo funciona ]</p>
        <h2 className="h2">Tres pasos, un solo viaje</h2>
        <div className="cols-3">
          {PASOS.map((p) => (
            <article className="tarjeta sombra" key={p.n}>
              <Icono n={p.i} />
              <p className="cifra-n">{p.n}</p>
              <h3>{p.t}</h3>
              <p className="sec">{p.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Ventaja() {
  return (
    <section className="seccion oscura">
      <div className="ancho">
        <p className="mono-etq claro">[ 03 · Tu ventaja ]</p>
        <h2 className="h2">Un asistente que conoce tu caso y revisa todas las puertas</h2>
        <ul className="circulos">
          {VENTAJAS.map((v) => (
            <li key={v.t}>
              <span className="disco">
                <Icono n={v.i} />
              </span>
              <div>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Planes() {
  const ruta = PLANES.find((p) => p.destacado)
  return (
    <section id="planes" className="seccion rejilla-puntos">
      <div className="ancho">
        <p className="mono-etq">[ 04 · Planes ]</p>
        <h2 className="h2">Menos de lo que cuesta equivocarte</h2>
        <p className="sec grande">
          Hoy el acceso es por invitación y sin pagar. Estos son los precios de lanzamiento; te
          avisamos antes de cobrar.
        </p>
        <div className="cols-2">
          {PLANES.map((p) => (
            <article className={`tarjeta sombra ${p.id === ruta?.id ? 'dest' : ''}`} key={p.id}>
              <p className="mono-etq">{p.nombre}</p>
              <p className="precio">{p.anual === 0 ? 'Gratis' : usd(p.anual)}</p>
              {p.anual > 0 && (
                <p className="sec">
                  al año · ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes · ahorras{' '}
                  {usd(ahorroAnual(p))}
                </p>
              )}
              <p>{p.para}</p>
              <ul className="filas">
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                className={p.id === ruta?.id ? 'btn btn-negro' : 'btn btn-borde'}
                data-evento={`clic_cta:timescale_plan_${p.id}`}
              >
                {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section id="garantia" className="seccion">
      <div className="ancho">
        <div className="destacado sombra">
          <p className="mono-etq">[ 05 · Garantía ]</p>
          <p className="cifra-xl">{VENTANA_DIAS} días</p>
          <h2 className="h3">Si trabajas de verdad y no ves resultados, te devolvemos tu dinero</h2>
          <ul className="filas">
            <li>Completas tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajas en el sistema al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactas a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
          </ul>
          <p className="sec">
            No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
            herramienta funciona cuando la usas a fondo.
          </p>
          <Link href="/garantia" className="btn btn-borde">
            Leer las condiciones
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="seccion rejilla-puntos">
      <div className="ancho estrecho">
        <p className="mono-etq">[ 06 · Preguntas ]</p>
        <h2 className="h2">Preguntas frecuentes</h2>
        <div className="faq">
          {PREGUNTAS.map((x) => (
            <details key={x.p}>
              <summary>{x.p}</summary>
              <p className="sec">{x.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Cierre({ copia }: { copia: string | null }) {
  return (
    <>
      <section className="seccion oscura cierre">
        <div className="ancho">
          <h2 className="h2">
            Tu viaje empieza <span className="naranja">aquí</span>
          </h2>
          <div className="botones">
            <Link
              href="/ingresar"
              className="btn btn-negro inv"
              data-evento="clic_cta:timescale_final"
            >
              Crear mi cuenta
            </Link>
            <Link href="/puntaje" className="btn btn-borde inv">
              Calcula tu puntaje gratis
            </Link>
          </div>
        </div>
      </section>
      <footer className="pie">
        <div className="ancho">
          <p>
            Herramienta de información y organización basada en fuentes oficiales del Gobierno de
            Canadá. No es asesoría migratoria ni representación legal.
          </p>
          <p>
            <Link href="/aviso-legal">Aviso legal</Link> ·{' '}
            <Link href="/privacidad">Privacidad</Link>
          </p>
          <p className="mono-etq">
            No estamos afiliados al Gobierno de Canadá ni a IRCC.
            {copia ? ` Copia del ${fechaLarga(copia)}.` : ''}
          </p>
        </div>
      </footer>
    </>
  )
}
