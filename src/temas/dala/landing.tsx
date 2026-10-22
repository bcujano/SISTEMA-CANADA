import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import { Ambiente } from './adornos'
import { Cerebro } from './cerebro'
import './dala.css'
import './dala-heroe.css'
import './dala-secciones.css'
import './dala-final.css'
import { Cinta, Datos } from './datos'
import { Cierre, Pie, Preguntas } from './final'
import { inter } from './fuente'
import { Pasos } from './pasos'
import { Garantia, Planes } from './planes'
import { Ventaja } from './ventaja'
import { Vivo } from './vivo'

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
      <div className="da-nav-der">
        <Link href="/ingresar" className="da-enlace da-nav-ing">
          Ingresar
        </Link>
        <Link href="/ingresar" className="da-pildora da-pildora-nav">
          Crear mi cuenta
        </Link>
      </div>
    </nav>
  )
}

function Heroe() {
  return (
    <header className="da-heroe" id="inicio">
      <div className="da-heroe-texto">
        <p className="da-etq da-entra" style={{ ['--i' as string]: 0 }}>
          De cero hasta aterrizar en Canadá
        </p>
        <h1 className="da-h1">
          {['Tu', 'camino', 'a', 'Canadá,'].map((w, i) => (
            <span key={w} className="da-pal">
              <span style={{ ['--i' as string]: i + 1 }}>{w}</span>
            </span>
          ))}
        </h1>
        <p className="da-cuerpo da-entra da-sub" style={{ ['--i' as string]: 6 }}>
          con las reglas oficiales y sin inventos.
        </p>
        <div className="da-acciones da-entra" style={{ ['--i' as string]: 7 }}>
          <Link href="/ingresar" className="da-pildora" data-evento="clic_cta:dala_hero">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="da-enlace">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </div>
      <div className="da-heroe-visual">
        <Cerebro />
      </div>
    </header>
  )
}

/** Constelación sobre terciopelo negro: un cerebro-hoja de triángulos que se arma y reacciona al mouse. */
export function LandingDala({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`dala ${inter.variable}`}>
      <Ambiente />
      <Vivo />
      <Nav />
      <main>
        <Heroe />
        <Cinta />
        <Datos datos={datos} />
        <Pasos />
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
