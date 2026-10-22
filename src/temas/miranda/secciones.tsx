import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { categoriaEnEspanol } from '@/lib/rondas'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import type { DatosLanding } from '../tipos'
import { Arce, Aviso, Edificio, Estrella, Maleta, Mapa, Sol, Tren } from './ilustraciones'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const PASOS = [
  {
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    Img: Maleta,
  },
  {
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés, pilotos y las vías poco comunes, con las reglas oficiales y su fecha.',
    Img: Mapa,
  },
  {
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    Img: Tren,
  },
]

type Ficha = { t: string; d: string; meta: string[]; Img: () => React.ReactNode; nuevo?: boolean }

function Tarjeta({ f }: { f: Ficha }) {
  return (
    <article className="m-proyecto">
      <f.Img />
      <div className="m-proyecto-cuerpo">
        <div className="m-proyecto-cab">
          <h3>{f.t}</h3>
          {f.nuevo && <span className="m-nuevo">Nuevo</span>}
        </div>
        <p>{f.d}</p>
      </div>
      <ul className="m-meta">
        {f.meta.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </article>
  )
}

export function Proyectos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const pasos: Ficha[] = PASOS.map((p, i) => ({
    t: p.t,
    d: p.d,
    Img: p.Img,
    meta: [`Paso ${i + 1} de 3`, 'Reglas oficiales'],
  }))
  const lecturas: Ficha[] = [
    {
      t: `${miles(datos.rondasTotal)} rondas de Express Entry`,
      d: 'Cada ronda registrada, con su categoría, sus invitaciones y su puntaje de corte.',
      Img: Arce,
      meta: ['Fuente: IRCC', 'Datos abiertos'],
      nuevo: true,
    },
    {
      t: `${miles(cifras.empleadores)} empleadores`,
      d: 'Con permiso para contratar del extranjero, para que sepas a quién escribir primero.',
      Img: Edificio,
      meta: ['Gobierno de Canadá', 'Datos abiertos'],
      nuevo: true,
    },
    {
      t: `${miles(cifras.avisos)} avisos de empleo`,
      d: `Leídos en ${cifras.meses} meses para mostrarte el mercado por ocupación, provincia y ciudad.`,
      Img: Aviso,
      meta: [`${cifras.meses} meses`, 'Datos abiertos'],
      nuevo: true,
    },
  ]
  return (
    <section className="m-seccion" id="como">
      <h2 className="m-h2">Tres pasos, y los datos que los sostienen</h2>
      <div className="m-grilla">
        {[...pasos, ...lecturas].map((f) => (
          <Tarjeta key={f.t} f={f} />
        ))}
      </div>
      <p className="m-nota">
        Fuente: Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
      </p>
    </section>
  )
}

export function Rondas({ datos }: { datos: DatosLanding }) {
  if (datos.rondas.length === 0) return null
  return (
    <section className="m-seccion">
      <h2 className="m-sec">Últimas rondas</h2>
      <ol className="m-rondas">
        {datos.rondas.map((x) => (
          <li key={x.etiqueta}>
            <span className="m-corte">{x.corte}</span>
            <span>
              {categoriaEnEspanol(x.categoria)}
              <br />
              <small>
                {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
              </small>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Ventaja() {
  return (
    <section className="m-seccion m-ventaja">
      <p className="m-gotica" aria-hidden>
        Verdad
      </p>
      <div>
        <h2 className="m-sec">Tu ventaja</h2>
        <h3 className="m-h3">Un asistente que conoce tu caso y revisa todas las puertas</h3>
        <ul className="m-lista">
          <li>
            Se presenta siempre como asistente virtual automático y puedes pasar con una persona.
          </li>
          <li>Usa tus datos y los cálculos oficiales; no inventa números.</li>
          <li>Cita la fuente oficial y dice qué debe revisar un profesional regulado.</li>
          <li>Nunca te ayuda a falsear información: eso cierra todas las puertas.</li>
        </ul>
      </div>
    </section>
  )
}

export function Planes() {
  return (
    <section className="m-seccion" id="planes">
      <h2 className="m-sec">Planes</h2>
      <p>
        Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se avisa
        con tiempo antes de cobrar.
      </p>
      <div className="m-dos">
        {PLANES.map((p) => (
          <article key={p.id} className="m-caja">
            <h3 className="m-h3">
              {p.nombre} {p.destacado && <Estrella className="m-estrella" />}
            </h3>
            <p>{p.para}</p>
            <p className="m-precio">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
            {p.anual > 0 && (
              <p>
                ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                {usd(ahorroAnual(p))}.
              </p>
            )}
            <ul className="m-lista">
              {p.incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              href="/ingresar"
              className="m-enlace"
              data-evento={`clic_cta:miranda_plan_${p.id}`}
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
    <section className="m-seccion m-dos">
      <div>
        <h2 className="m-sec">Garantía de {VENTANA_DIAS} días</h2>
        <h3 className="m-h3">
          Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
        </h3>
        <p>
          No es una garantía de visa: nadie puede prometerla. Es una garantía de que la herramienta
          funciona cuando la usas a fondo.
        </p>
      </div>
      <div>
        <p>Para pedirla, el sistema debe mostrar que:</p>
        <ul className="m-lista">
          <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
          <li>
            Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
          </li>
          <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
        </ul>
        <Link href="/garantia" className="m-enlace">
          Leer las condiciones
        </Link>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="m-seccion" id="preguntas">
      <h2 className="m-sec">Preguntas</h2>
      <div className="m-faq">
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

/** Sello postal perforado con sol naranja, firma y filas para llenar. */
export function Sello() {
  return (
    <section className="m-seccion m-cierre">
      <div>
        <h2 className="m-h3">Tu viaje empieza aquí</h2>
        <p>Abre tu cuenta y deja que el sistema haga la cuenta con las reglas oficiales.</p>
        <Link href="/ingresar" className="m-enlace" data-evento="clic_cta:miranda_final">
          Crear mi cuenta
        </Link>
      </div>
      <div className="m-sello">
        <Sol />
        <p className="m-sello-t">Correo · Canadá</p>
        <p className="m-firma">{MARCA}</p>
        <p className="m-fila">
          <span>Nombre</span>
        </p>
        <p className="m-fila">
          <span>Fecha</span>
        </p>
      </div>
    </section>
  )
}
