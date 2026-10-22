import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { categoriaEnEspanol } from '@/lib/rondas'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import type { DatosLanding } from '../tipos'
import { Destello, Visor } from './motivos'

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

export function Titular({ rotulo, children }: { rotulo: string; children: React.ReactNode }) {
  return (
    <div className="atl-titular">
      <Destello />
      <div>
        <p className="atl-mono atl-tenue">{rotulo}</p>
        <h2 className="atl-h2">{children}</h2>
      </div>
    </div>
  )
}

/** TUS / PUERTAS / SE / ABREN en cuatro columnas de tipografía enorme. */
export function Pregon() {
  const palabras = ['Tus', 'Puertas', 'Se', 'Abren']
  return (
    <section className="atl-seccion atl-pregon" aria-label="Tus puertas se abren">
      {palabras.map((p, i) => (
        <div key={p} className="atl-pregon-col">
          <span className="atl-mono atl-tenue">0{i + 1}</span>
          <p className={`atl-gigante${p === 'Puertas' ? ' atl-cobalto' : ''}`}>{p}</p>
        </div>
      ))}
    </section>
  )
}

export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const celdas = [
    { n: miles(datos.rondasTotal), t: 'rondas de Express Entry registradas' },
    { n: miles(cifras.empleadores), t: 'empleadores con permiso para contratar del extranjero' },
    { n: miles(cifras.avisos), t: `avisos de empleo leídos en ${cifras.meses} meses` },
  ]
  return (
    <section id="datos" className="atl-seccion">
      <Titular rotulo="Datos reales, no promesas">Lo que ya pasó, medido</Titular>
      <div className="atl-grilla">
        {celdas.map((c) => (
          <Visor key={c.t} className="atl-celda">
            <p className="atl-cifra">{c.n}</p>
            <p className="atl-celda-txt">{c.t}</p>
          </Visor>
        ))}
      </div>
      {datos.rondas.length > 0 && (
        <Visor className="atl-rondas">
          <p className="atl-mono atl-tenue">Últimas rondas de Express Entry · IRCC</p>
          <ul>
            {datos.rondas.map((x) => (
              <li key={x.etiqueta}>
                <div>
                  <p>{categoriaEnEspanol(x.categoria)}</p>
                  <p className="atl-mono atl-tenue">
                    {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                  </p>
                </div>
                <p className="atl-corte">{x.corte}</p>
              </li>
            ))}
          </ul>
        </Visor>
      )}
      <p className="atl-mono atl-tenue atl-fuente">
        Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
      </p>
    </section>
  )
}

export function Pasos() {
  return (
    <section id="como" className="atl-seccion">
      <Titular rotulo="Cómo funciona">
        Tres pasos, un solo <b className="atl-cobalto">viaje</b>
      </Titular>
      <div className="atl-grilla">
        {PASOS.map((p) => (
          <Visor key={p.n} className="atl-celda">
            <p className="atl-mono atl-cobalto">{p.n}</p>
            <div>
              <h3 className="atl-h3">{p.t}</h3>
              <p className="atl-celda-txt">{p.d}</p>
            </div>
          </Visor>
        ))}
      </div>
    </section>
  )
}

export function Ventaja() {
  return (
    <section className="atl-seccion">
      <Titular rotulo="Tu ventaja">
        Un asistente que conoce <b className="atl-cobalto">tu caso</b>
      </Titular>
      <ul className="atl-ventajas">
        {VENTAJAS.map((v, i) => (
          <li key={v}>
            <span className="atl-mono atl-cobalto">0{i + 1}</span>
            {v}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Planes() {
  return (
    <section id="planes" className="atl-seccion">
      <Titular rotulo="Planes">
        Menos de lo que cuesta <b className="atl-cobalto">equivocarte</b> una vez
      </Titular>
      <p className="atl-cuerpo atl-tenue">
        Estamos en acceso por invitación: hoy entras sin pagar. Estos son los precios de lanzamiento
        y se avisa con tiempo antes de cobrar.
      </p>
      <div className="atl-planes">
        {PLANES.map((p) => (
          <article key={p.id} className={`atl-tarjeta${p.destacado ? ' atl-dest' : ''}`}>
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
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="atl-seccion">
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
    </section>
  )
}

export function Preguntas() {
  return (
    <section id="preguntas" className="atl-seccion">
      <Titular rotulo="Preguntas frecuentes">Lo que casi todos preguntan</Titular>
      <div className="atl-preguntas">
        {PREGUNTAS.map((x) => (
          <details key={x.p}>
            <summary>{x.p}</summary>
            <p className="atl-tenue">{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
