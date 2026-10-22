import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { Ambiente, Constelacion } from './adornos'
import { Cerebro } from './cerebro'
import './dala.css'
import { inter } from './fuente'
import { Cierre, Garantia, Pie, Planes, Preguntas, Ventaja } from './secciones'

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    f: 'anillo' as const,
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
    f: 'rayos' as const,
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    f: 'camino' as const,
  },
]

function Logo() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="da-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8052ff" />
          <stop offset="1" stopColor="#15846e" />
        </linearGradient>
      </defs>
      <polygon points="13,2 24,23 2,23" fill="url(#da-logo)" />
    </svg>
  )
}

function Nav() {
  return (
    <nav className="da-nav" aria-label="Principal">
      <a href="#inicio" className="da-logo">
        <Logo />
        <span>{MARCA}</span>
      </a>
      <ul>
        <li>
          <a href="#datos">Datos</a>
        </li>
        <li>
          <a href="#como">Cómo funciona</a>
        </li>
        <li>
          <a href="#planes">Planes</a>
        </li>
        <li>
          <a href="#preguntas">Preguntas</a>
        </li>
      </ul>
      <Link href="/ingresar" className="da-pildora da-pildora-nav">
        Crear mi cuenta
      </Link>
    </nav>
  )
}

function Heroe() {
  return (
    <header className="da-fila da-heroe" id="inicio">
      <div className="da-texto">
        <p className="da-etq">De cero hasta aterrizar en Canadá</p>
        <h1 className="da-h1">Tu camino a Canadá.</h1>
        <p className="da-cuerpo">Con las reglas oficiales y sin inventos.</p>
        <div className="da-acciones">
          <Link href="/ingresar" className="da-pildora" data-evento="clic_cta:dala_hero">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="da-enlace">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </div>
      <div className="da-visual">
        <Cerebro />
      </div>
    </header>
  )
}

function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  return (
    <section className="da-fila" id="datos">
      <div className="da-visual da-cifra">
        <p className="da-etq">Datos reales, no promesas</p>
        <p className="da-h2 da-gigante">{miles(datos.rondasTotal)}</p>
        <p className="da-cuerpo">rondas de Express Entry registradas</p>
      </div>
      <div className="da-texto">
        <p className="da-h2">{miles(cifras.empleadores)}</p>
        <p className="da-cuerpo">empleadores con permiso para contratar del extranjero</p>
        <p className="da-h2">{miles(cifras.avisos)}</p>
        <p className="da-cuerpo">avisos de empleo en {cifras.meses} meses</p>
        {datos.rondas.length > 0 && (
          <ul className="da-rondas">
            {datos.rondas.map((x) => (
              <li key={x.etiqueta}>
                <span className="da-etq">{categoriaEnEspanol(x.categoria)}</span>
                <span className="da-cuerpo">
                  {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones · corte {x.corte}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="da-cuerpo da-sec">
          Fuente: Datos abiertos del Gobierno de Canadá
          {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
        </p>
      </div>
    </section>
  )
}

/** Constelación sobre terciopelo negro: fondo #000 en todo, sin cajas, y una firma de triángulos que respiran. */
export function LandingDala({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`dala ${inter.variable}`}>
      <Ambiente />
      <Nav />
      <main>
        <Heroe />
        <Datos datos={datos} />
        <div id="como" />
        {PASOS.map((p, i) => (
          <section key={p.n} className={`da-fila ${i % 2 === 0 ? 'da-inv' : ''}`}>
            <div className="da-visual">
              <Constelacion forma={p.f} semilla={i + 2} />
            </div>
            <div className="da-texto">
              <p className="da-etq">Paso {p.n}</p>
              <h2 className="da-h2">{p.t}</h2>
              <p className="da-cuerpo">{p.d}</p>
            </div>
          </section>
        ))}
        <Ventaja />
        <Planes />
        <Garantia />
        <Preguntas />
        <Cierre />
      </main>
      <Pie />
    </div>
  )
}
