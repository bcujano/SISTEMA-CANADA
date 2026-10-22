import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { Cabecera } from './cabecera'
import { Arce, Foto } from './foto'
import { caveat, inter } from './fuente'
import { Pestanas } from './pestanas'
import { Atmosfera, Pie, SeccionesFinales } from './secciones'
import './superhuman.css'

const PUERTAS = [
  ['Express Entry', 'Tu puntaje y las rondas recientes.'],
  ['Provincias', 'Programas que buscan tu perfil.'],
  ['Estudio', 'Permisos y rutas para estudiar.'],
  ['Trabajo', 'Ofertas y permisos de trabajo.'],
  ['Francés', 'Más puntos y más puertas.'],
  ['Vías poco comunes', 'Pilotos y programas de nicho.'],
] as const

const PASOS = [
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

const TAREAS = ['Reunir tus resultados de idioma', 'Revisar tus puertas', 'Contactar empleadores']

function Anuncio() {
  return (
    <div className="s-anuncio">
      <p className="s-pastilla">
        <span>Acceso por invitación y sin cobro por ahora.</span>
        <Link href="/ingresar">Crear mi cuenta</Link>
      </p>
    </div>
  )
}

function TarjetaRonda({ datos }: { datos: DatosLanding }) {
  const r = datos.rondas[0]
  return (
    <aside className="s-vidrio s-vidrio-izq" aria-label="Ronda reciente de Express Entry">
      <p className="s-mini">Última ronda de Express Entry</p>
      {r ? (
        <>
          <p className="s-vidrio-t">{categoriaEnEspanol(r.categoria)}</p>
          <p className="s-vidrio-cifra">{r.corte}</p>
          <p className="s-mini">
            Puntaje de corte · {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
          </p>
        </>
      ) : (
        <>
          <p className="s-vidrio-cifra">{miles(datos.rondasTotal)}</p>
          <p className="s-mini">rondas revisadas en datos oficiales</p>
        </>
      )}
    </aside>
  )
}

function TarjetaTarea() {
  return (
    <aside className="s-vidrio s-vidrio-der" aria-label="Ejemplo del tablero de tareas">
      <p className="s-mini">Tu tablero</p>
      <ul>
        {TAREAS.map((t, i) => (
          <li key={t} data-hecho={i === 0}>
            <span className="s-check" aria-hidden="true">
              {i === 0 ? '✓' : ''}
            </span>
            {t}
          </li>
        ))}
      </ul>
    </aside>
  )
}

function Heroe({ datos }: { datos: DatosLanding }) {
  return (
    <section className="s-heroe">
      <Foto />
      <div className="s-heroe-texto">
        <p className="s-eyebrow">De cero hasta aterrizar en Canadá</p>
        <h1 className="s-display">Tu camino a Canadá, con las reglas oficiales y sin inventos.</h1>
        <p className="s-sub">
          Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil y qué hacer
          primero.
        </p>
        <div className="s-botones">
          <Link href="/ingresar" className="s-boton" data-evento="clic_cta:superhuman_hero">
            Crear mi cuenta <span aria-hidden="true">→</span>
          </Link>
          <Link href="/puntaje" className="s-boton-lila">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </div>
      <TarjetaRonda datos={datos} />
      <TarjetaTarea />
    </section>
  )
}

function Puertas() {
  return (
    <section className="s-seccion" id="puertas">
      <h2 className="s-h2">Seis puertas a Canadá. Mira cuáles son tuyas.</h2>
      <div className="s-celdas">
        {PUERTAS.map(([t, d], i) => (
          <article key={t} className="s-celda">
            <span className="s-celda-n">0{i + 1}</span>
            <div>
              <h3 className="s-h3">{t}</h3>
              <p>{d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Suite() {
  return (
    <section className="s-seccion" id="suite">
      <h2 className="s-h2">Todo lo que necesitas, en un solo lugar.</h2>
      <Pestanas />
    </section>
  )
}

function Datos({ datos }: { datos: DatosLanding }) {
  const fuente = `Datos abiertos del Gobierno de Canadá${
    datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''
  }`
  return (
    <section className="s-seccion" id="datos">
      <h2 className="s-h2">Los números son reales.</h2>
      <div className="s-productos">
        <article className="s-tarjeta">
          <p className="s-cifra">{miles(datos.rondasTotal)}</p>
          <p>rondas de Express Entry revisadas.</p>
          <Link href="/puntaje" className="s-violeta">
            Más información
          </Link>
        </article>
        <article className="s-tarjeta">
          <p className="s-cifra">{miles(datos.cifras.empleadores)}</p>
          <p>empleadores con permiso para contratar del extranjero.</p>
          <Link href="/ingresar" className="s-violeta">
            Más información
          </Link>
        </article>
        <article className="s-tarjeta">
          <p className="s-cifra">{miles(datos.cifras.avisos)}</p>
          <p>avisos de empleo en {datos.cifras.meses} meses.</p>
          <Link href="/ingresar" className="s-violeta">
            Más información
          </Link>
        </article>
      </div>
      {datos.rondas.length > 0 && (
        <div className="s-tarjeta s-rondas">
          <p className="s-mini">Últimas rondas de Express Entry</p>
          <ul>
            {datos.rondas.map((x) => (
              <li key={x.etiqueta}>
                <div>
                  <p className="s-fuerte">{categoriaEnEspanol(x.categoria)}</p>
                  <p className="s-mini">
                    {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                  </p>
                </div>
                <p className="s-cifra s-cifra-med">{x.corte}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="s-mini">Fuente: {fuente}</p>
    </section>
  )
}

function Laguna() {
  return (
    <section className="s-laguna">
      <div className="s-laguna-int">
        <div>
          <p className="s-eyebrow s-claro">Tu ventaja</p>
          <h2 className="s-h2 s-blanco">Un asistente que conoce tu caso y no inventa nada.</h2>
          <ul>
            <li>
              Se presenta como asistente virtual automático y puedes pasar con una persona cuando
              quieras.
            </li>
            <li>Usa cálculos oficiales: ningún número lo inventa un modelo.</li>
            <li>Cita la fuente oficial de cada regla.</li>
            <li>Nunca te ayuda a falsear información.</li>
          </ul>
        </div>
        <div className="s-geo" aria-hidden="true">
          <span className="s-rect s-rect-1" />
          <span className="s-rect s-rect-2" />
          <span className="s-rect s-rect-3" />
          <Arce className="s-geo-arce" />
          <svg className="s-garabato" viewBox="0 0 240 80">
            <title>Garabato</title>
            <path
              d="M6 50 C30 8 52 70 78 34 S128 6 150 44 S200 70 232 20"
              fill="none"
              stroke="#d4c7ff"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span className={`s-mano ${caveat.className}`}>sin inventos</span>
        </div>
      </div>
    </section>
  )
}

function Pasos() {
  return (
    <section className="s-seccion">
      <h2 className="s-h2">Cómo funciona, en tres pasos.</h2>
      <div className="s-productos">
        {PASOS.map((p) => (
          <article key={p.n} className="s-tarjeta">
            <p className="s-mini">{p.n}</p>
            <h3 className="s-h3">{p.t}</h3>
            <p>{p.d}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

/** Landing «Superhuman»: dashboard editorial de hora dorada, claro, con fotografía en SVG. */
export function LandingSuperhuman({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`superhuman ${inter.variable} ${caveat.variable}`}>
      <Anuncio />
      <Cabecera />
      <Heroe datos={datos} />
      <Puertas />
      <Suite />
      <Datos datos={datos} />
      <Laguna />
      <Pasos />
      <SeccionesFinales />
      <Atmosfera />
      <Pie />
    </div>
  )
}
