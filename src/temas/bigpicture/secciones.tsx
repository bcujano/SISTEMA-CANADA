import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { categoriaEnEspanol } from '@/lib/rondas'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import type { DatosLanding } from '../tipos'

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

const VENTAJAS = [
  'Se presenta siempre como asistente virtual automático y puedes pasar con una persona.',
  'Usa tus datos y los cálculos oficiales; no inventa números.',
  'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
]

const Etq = ({ children }: { children: string }) => <p className="etq">[{children}]</p>

export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras, rondas } = datos
  const filas = [
    [miles(datos.rondasTotal), 'rondas de Express Entry registradas'],
    [miles(cifras.empleadores), 'empleadores con permiso para contratar del extranjero'],
    [miles(cifras.avisos), `avisos de empleo leídos en ${cifras.meses} meses`],
  ]
  return (
    <section className="sec" id="datos">
      <Etq>01-07 DATOS REALES</Etq>
      <h2 className="h2">Datos reales, no promesas</h2>
      <ul className="tabla">
        {filas.map(([n, t]) => (
          <li key={t}>
            <span className="num">{n}</span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
      {rondas.length > 0 && (
        <div className="tarjeta">
          <p className="etq">[ÚLTIMAS RONDAS · IRCC]</p>
          <ul className="tabla chica">
            {rondas.map((r) => (
              <li key={r.etiqueta}>
                <span className="num">{r.corte}</span>
                <span>
                  {categoriaEnEspanol(r.categoria)} · {fechaLarga(r.fecha)} ·{' '}
                  {miles(r.invitaciones)} invitaciones
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="etq fuente">
        Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
      </p>
    </section>
  )
}

export function Pasos() {
  return (
    <section className="sec" id="como">
      <Etq>02-07 CÓMO FUNCIONA</Etq>
      <h2 className="h2">Tres pasos, un solo viaje</h2>
      <div className="trio">
        {PASOS.map((p) => (
          <article className="tarjeta" key={p.n}>
            <p className="etq">[{p.n}]</p>
            <h3 className="h3">{p.t}</h3>
            <p>{p.d}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Ventaja() {
  return (
    <section className="sec">
      <Etq>03-07 TU VENTAJA</Etq>
      <h2 className="h2">Un asistente que conoce tu caso</h2>
      <ul className="tabla chica">
        {VENTAJAS.map((v, i) => (
          <li key={v}>
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <span>{v}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Planes() {
  return (
    <section className="sec" id="planes">
      <Etq>04-07 PLANES</Etq>
      <h2 className="h2">Menos de lo que cuesta equivocarte</h2>
      <p className="cuerpo">
        Hoy el acceso es por invitación y sin pagar. Estos son los precios de lanzamiento; te
        avisamos antes de cobrar.
      </p>
      <div className="duo">
        {PLANES.map((p) => (
          <article className={`tarjeta ${p.destacado ? 'tinta' : ''}`} key={p.id}>
            <p className="etq">[{p.nombre}]</p>
            <p className="precio">{p.anual === 0 ? 'GRATIS' : usd(p.anual)}</p>
            {p.anual > 0 && (
              <p>
                al año · ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes · ahorras{' '}
                {usd(ahorroAnual(p))}
              </p>
            )}
            <p>{p.para}</p>
            <ul className="lista">
              {p.incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              href="/ingresar"
              className="boton"
              data-evento={`clic_cta:bigpicture_plan_${p.id}`}
            >
              {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="sec" id="garantia">
      <Etq>05-07 GARANTÍA</Etq>
      <h2 className="display chico" style={{ ['--c' as string]: 7 }}>
        {VENTANA_DIAS} DÍAS
      </h2>
      <p className="cuerpo grande">
        Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
      </p>
      <ul className="lista cuerpo">
        <li>Completas tu perfil y tu mapa, sin datos pendientes.</li>
        <li>
          Trabajas en el sistema al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
        </li>
        <li>Contactas a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
      </ul>
      <p className="cuerpo">
        No es una garantía de visa: nadie puede prometerla. Es una garantía de que la herramienta
        funciona cuando la usas a fondo.
      </p>
      <Link href="/garantia" className="boton">
        Leer las condiciones
      </Link>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="sec">
      <Etq>06-07 PREGUNTAS</Etq>
      <h2 className="h2">Preguntas</h2>
      <div className="faq">
        {PREGUNTAS.map((x) => (
          <details key={x.p}>
            <summary>{x.p}</summary>
            <p className="cuerpo">{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
