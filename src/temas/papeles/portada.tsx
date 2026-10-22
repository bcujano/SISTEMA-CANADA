import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import { Avion, Hoja } from './ilustraciones'
import { Mascota } from './mascota'

function Letras({ texto, desde = 0, clase }: { texto: string; desde?: number; clase: string }) {
  return (
    <span className={`pa-linea ${clase}`} aria-hidden>
      {[...texto].map((l, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: las letras se repiten y el orden es fijo
          key={i}
          className="pa-letra"
          style={{ '--i': desde + i } as never}
        >
          <span className="pa-letra-i">{l === ' ' ? ' ' : l}</span>
        </span>
      ))}
    </span>
  )
}

const CONFETI = [
  ['#f4ed36', '8%', '18%', 0],
  ['#f8c1ba', '22%', '62%', 1.2],
  ['#b5c995', '47%', '12%', 2.1],
  ['#f9cc73', '71%', '70%', 0.6],
  ['#f9f5f2', '88%', '24%', 1.7],
  ['#c94245', '94%', '58%', 2.6],
] as const

export function Nav() {
  return (
    <nav className="pa-nav" aria-label="Principal">
      <a href="#inicio" className="pa-wordmark">
        {MARCA}
      </a>
      <div className="pa-nav-links">
        <a href="#como" className="pa-mono">
          Cómo funciona
        </a>
        <a href="#datos" className="pa-mono">
          Datos
        </a>
        <a href="#planes" className="pa-mono">
          Planes
        </a>
        <Link href="/ingresar" className="pa-boton pa-mini pa-crema">
          Ingresar
        </Link>
      </div>
    </nav>
  )
}

export function Portada() {
  return (
    <header className="pa-hero" id="inicio">
      <div className="pa-halo" aria-hidden />
      {CONFETI.map(([c, x, y, d]) => (
        <i
          key={x}
          className="pa-confeti-p"
          style={{ background: c, left: x, top: y, animationDelay: `${d}s` }}
          aria-hidden
        />
      ))}
      <Avion className="pa-avion" />
      <Hoja color="#b5c995" className="pa-hoja-flota pa-hf1" />
      <Hoja color="#f8c1ba" className="pa-hoja-flota pa-hf2" />
      <p className="pa-etiqueta pa-mono pa-kicker">Información oficial · Express Entry y más</p>
      <div className="pa-hero-cuerpo">
        <Mascota className="pa-hero-mascota" />
        <h1 className="pa-titular" aria-label="Tu camino a Canadá">
          <Letras texto="TU CAMINO" clase="pa-y" />
          <Letras texto="A CANADÁ" desde={9} clase="pa-b" />
        </h1>
      </div>
      <div className="pa-hero-pie">
        <p className="pa-mono pa-sub">
          Tu camino a Canadá, con las reglas oficiales y sin inventos. Descubre cuántos puntos
          tienes hoy y qué puertas se abren para tu perfil.
        </p>
        <div className="pa-acciones">
          <Link href="/ingresar" className="pa-boton pa-crema" data-evento="clic_cta:papeles_hero">
            <span>Crear mi cuenta</span>
          </Link>
          <Link href="/puntaje" className="pa-boton pa-contorno">
            <span>Calcula tu puntaje gratis</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export function Cinta({ textos, clase = '' }: { textos: string[]; clase?: string }) {
  const fila = textos.map((t) => (
    <span key={t} className="pa-cinta-t">
      {t}
      <Hoja color="#c94245" className="pa-cinta-h" />
    </span>
  ))
  return (
    <div className={`pa-cinta mq ${clase}`} aria-hidden>
      <div className="mq-pista">
        <div className="pa-cinta-fila">{fila}</div>
        <div className="pa-cinta-fila">{fila}</div>
      </div>
    </div>
  )
}
