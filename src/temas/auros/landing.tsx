import Link from 'next/link'
import type { CSSProperties } from 'react'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import './auros.css'
import './auros-hero.css'
import './auros-escenas.css'
import './auros-pasos.css'
import './auros-planes.css'
import './auros-final.css'
import { Arce } from './diagrama'
import { Esfera } from './esfera'
import { Cierre, Garantia, Pie, Planes, Preguntas } from './final'
import { dmSans } from './fuente'
import { Brillo } from './movimiento'
import { Ola } from './paisaje'
import { Asistente, Cifras, Frase, Pasos, Rondas } from './partes'
import { Vias } from './vias'

const TITULAR = 'Tu camino a Canadá, con las reglas oficiales y sin inventos.'.split(' ')
const CINTA = ['Express Entry', 'Provincias', 'Estudio', 'Trabajo', 'Francés', 'Empleadores']

function Nav() {
  return (
    <nav className="a-nav" aria-label="Principal">
      <Link href="/" className="a-logo">
        <Arce className="a-logo-arce" />
        {MARCA}
      </Link>
      <div className="a-nav-enlaces">
        <a href="#explora">Vías</a>
        <a href="#cifras">Datos</a>
        <a href="#pasos">Cómo funciona</a>
        <a href="#planes">Planes</a>
        <a href="#preguntas">Preguntas</a>
      </div>
      <div className="a-nav-acc">
        <Link href="/ingresar" className="a-nav-ing">
          Ingresar
        </Link>
        <Link href="/ingresar" className="a-boton a-boton-kelp a-boton-chico">
          Crear mi cuenta
        </Link>
      </div>
    </nav>
  )
}

function Portada() {
  return (
    <Brillo como="header" className="a-hero">
      <div className="a-orbe a-orbe-1" aria-hidden="true" />
      <div className="a-orbe a-orbe-2" aria-hidden="true" />
      <div className="a-orbe a-orbe-3" aria-hidden="true" />
      <div className="a-cursor" aria-hidden="true" />
      <Esfera />
      <svg viewBox="0 0 600 600" className="a-orbita" aria-hidden="true">
        <ellipse cx="300" cy="300" rx="285" ry="90" />
        <ellipse cx="300" cy="300" rx="285" ry="90" transform="rotate(60 300 300)" />
        <ellipse cx="300" cy="300" rx="285" ry="90" transform="rotate(120 300 300)" />
      </svg>
      <Nav />
      <div className="a-hero-centro">
        <p className="a-etiqueta a-entra" style={{ '--d': '0.1s' } as CSSProperties}>
          De cero hasta aterrizar en Canadá
        </p>
        <h1 className="a-display">
          {TITULAR.map((w, i) => (
            <span
              key={w}
              className="a-pal"
              style={{ '--d': `${0.25 + i * 0.07}s` } as CSSProperties}
            >
              <span>{w}</span>
            </span>
          ))}
        </h1>
        <p className="a-sub a-entra" style={{ '--d': '1s' } as CSSProperties}>
          Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil —también las poco
          comunes— y qué hacer primero.
        </p>
        <div className="a-botones a-entra" style={{ '--d': '1.2s' } as CSSProperties}>
          <Link
            href="/ingresar"
            className="a-boton a-boton-aurora"
            data-evento="clic_cta:auros_hero"
          >
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="a-boton a-boton-borde">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </div>
      <a href="#explora" className="a-baja a-entra" style={{ '--d': '1.6s' } as CSSProperties}>
        <span>Desplázate</span>
        <i />
      </a>
    </Brillo>
  )
}

function Cinta() {
  return (
    <div className="a-cinta-hero mq" aria-hidden="true">
      <div className="mq-pista" style={{ '--mq-t': '34s' } as CSSProperties}>
        {[0, 1].map((k) => (
          <span key={k}>
            {CINTA.map((c) => (
              <b key={c}>
                {c} <Arce className="a-cinta-arce" />
              </b>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Landing «Auros»: terminal abisal fintech con una esfera de partículas como firma. */
export function LandingAuros({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`auros ${dmSans.variable}`}>
      <Portada />
      <Cinta />
      <section className="a-seccion" id="explora">
        <p className="a-cinetico" aria-hidden="true">
          <span>Explora</span>
        </p>
        <p className="a-etiqueta">Explora tus tres vías</p>
        <Vias />
      </section>
      <Ola />
      <Cifras datos={datos} />
      <Ola alReves />
      <Rondas datos={datos} />
      <Pasos />
      <Asistente />
      <Frase />
      <Planes />
      <Garantia />
      <Preguntas />
      <Cierre />
      <Pie />
    </div>
  )
}
