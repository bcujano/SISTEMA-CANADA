import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { categoriaEnEspanol } from '@/lib/rondas'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import type { DatosLanding } from '../tipos'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

export const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés, pilotos y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

export const VIAS = [
  'Express Entry',
  'Nominación provincial',
  'Estudio',
  'Trabajo',
  'Francés',
  'Pilotos',
]

export function Fuente({ datos }: { datos: DatosLanding }) {
  return (
    <p className="c-cap">
      Fuente: Datos abiertos del Gobierno de Canadá
      {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
    </p>
  )
}

export function Cifras({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const lista = [
    { n: miles(datos.rondasTotal), t: 'rondas de Express Entry registradas' },
    { n: miles(cifras.empleadores), t: 'empleadores con permiso para contratar del extranjero' },
    { n: miles(cifras.avisos), t: 'avisos de empleo leídos' },
    { n: miles(cifras.meses), t: 'meses de avisos en la lectura' },
  ]
  return (
    <section className="c-seccion" id="datos">
      <p className="c-tag">Datos reales, no promesas</p>
      <div className="c-cuatro">
        {lista.map((c) => (
          <div key={c.t} className="c-tarjeta c-ember">
            <p className="c-cifra">{c.n}</p>
            <p>{c.t}</p>
          </div>
        ))}
      </div>
      <Fuente datos={datos} />
    </section>
  )
}

export function Rondas({ datos }: { datos: DatosLanding }) {
  if (datos.rondas.length === 0) return null
  return (
    <section className="c-seccion">
      <h2 className="c-h2">Últimas rondas</h2>
      <div className="c-tres">
        {datos.rondas.map((x) => (
          <article key={x.etiqueta} className="c-tarjeta c-lima">
            <p className="c-tag c-sulfur">{categoriaEnEspanol(x.categoria)}</p>
            <p className="c-corte">{x.corte}</p>
            <p>
              {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
            </p>
          </article>
        ))}
      </div>
      <Fuente datos={datos} />
    </section>
  )
}

export function Pasos() {
  return (
    <section className="c-seccion" id="como">
      <h2 className="c-h2">Tres pasos, un solo viaje</h2>
      <div className="c-tres">
        {PASOS.map((p) => (
          <article key={p.n} className="c-tarjeta c-lima">
            <p className="c-tag c-sulfur">Paso {p.n}</p>
            <h3 className="c-h3">{p.t}</h3>
            <p>{p.d}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Ventaja() {
  return (
    <section className="c-seccion">
      <div className="c-tarjeta c-violeta c-ventaja">
        <span className="c-ht-blanco" aria-hidden />
        <div className="c-ventaja-in">
          <p className="c-tag c-sulfur">Tu ventaja</p>
          <h2 className="c-h2 c-blanco">Un asistente que conoce tu caso</h2>
          <ul className="c-lista">
            <li>
              Se presenta siempre como asistente virtual automático y puedes pasar con una persona.
            </li>
            <li>Usa tus datos y los cálculos oficiales; no inventa números.</li>
            <li>Cita la fuente oficial y dice qué debe revisar un profesional regulado.</li>
            <li>Nunca te ayuda a falsear información: eso cierra todas las puertas.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Planes() {
  return (
    <section className="c-seccion" id="planes">
      <h2 className="c-h2">Planes</h2>
      <p className="c-sub">
        Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se avisa
        con tiempo antes de cobrar.
      </p>
      <div className="c-dos">
        {PLANES.map((p) => (
          <article key={p.id} className={`c-tarjeta ${p.destacado ? 'c-ember' : 'c-lima'}`}>
            <p className="c-tag c-sulfur">{p.destacado ? 'El que más se usa' : 'Para empezar'}</p>
            <h3 className="c-h3">{p.nombre}</h3>
            <p>{p.para}</p>
            <p className="c-precio">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
            {p.anual > 0 && (
              <p>
                ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                {usd(ahorroAnual(p))}.
              </p>
            )}
            <ul className="c-lista">
              {p.incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              href="/ingresar"
              data-evento={`clic_cta:caldera_plan_${p.id}`}
              className={`c-boton ${p.destacado ? 'c-boton-obs' : 'c-boton-ember'}`}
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
    <section className="c-seccion">
      <div className="c-tarjeta c-lima c-garantia">
        <div>
          <p className="c-tag c-sulfur">Garantía de {VENTANA_DIAS} días</p>
          <h2 className="c-h2">
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
          </h2>
          <p>
            No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
            herramienta funciona cuando la usas a fondo.
          </p>
        </div>
        <div>
          <p>Para pedirla, el sistema debe mostrar que:</p>
          <ul className="c-lista">
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
          </ul>
          <Link href="/garantia" className="c-enlace">
            Leer las condiciones
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="c-seccion" id="preguntas">
      <h2 className="c-h2">Preguntas</h2>
      <div className="c-faq">
        {PREGUNTAS.map((x) => (
          <details key={x.p} className="c-tarjeta c-lima">
            <summary>{x.p}</summary>
            <p>{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
