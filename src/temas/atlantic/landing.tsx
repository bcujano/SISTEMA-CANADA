import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import './atlantic.css'
import './secciones.css'
import './secciones2.css'
import './secciones3.css'
import './responsivo.css'
import { Cinta, Datos } from './datos'
import { inter, mono } from './fuente'
import { Escena } from './interactivo'
import { Chevron, Cordillera } from './motivos'
import { Ola } from './ola'
import { Pasos } from './pasos'
import { Asistente, Cierre, Garantia, Planes, Preguntas } from './resto'

const NAV = [
  { href: '#datos', t: 'Datos' },
  { href: '#como', t: 'Cómo funciona' },
  { href: '#planes', t: 'Planes' },
  { href: '#preguntas', t: 'Preguntas' },
]

function Nav() {
  return (
    <header className="atl-nav">
      <Link href="/" className="atl-logo">
        <span className="atl-cuadro" aria-hidden />
        {MARCA}
      </Link>
      <nav aria-label="Principal" className="atl-mono atl-nav-items">
        {NAV.map((n, i) => (
          <a key={n.href} href={n.href} className={i === 0 ? 'atl-activo' : undefined}>
            {n.t}
          </a>
        ))}
      </nav>
      <Link href="/ingresar" className="atl-btn atl-btn-naranja">
        Crear mi cuenta
      </Link>
    </header>
  )
}

/** Observatorio de medianoche: el titular entra palabra por palabra sobre un campo de puntos vivo. */
const TITULAR: [string, boolean][] = [
  ['Tu', false],
  ['camino', true],
  ['a', false],
  ['Canadá,', true],
  ['con', false],
  ['las', false],
  ['reglas', false],
  ['oficiales', true],
  ['y', false],
  ['sin', false],
  ['inventos.', false],
]

export function LandingAtlantic({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`atlantic ${inter.variable} ${mono.variable}`}>
      <section className="atl-hero">
        <Ola />
        <Nav />
        <div className="atl-hero-cuerpo">
          <p className="atl-mono atl-tenue atl-entra" style={{ '--i': 0 } as React.CSSProperties}>
            De cero hasta aterrizar en Canadá
          </p>
          <h1
            className="atl-h1"
            aria-label="Tu camino a Canadá, con las reglas oficiales y sin inventos."
          >
            {TITULAR.map(([w, c], i) => (
              <span key={w} className="atl-pal" aria-hidden>
                <span
                  className={c ? 'atl-cobalto' : undefined}
                  style={{ '--i': i + 1 } as React.CSSProperties}
                >
                  {w}
                </span>
              </span>
            ))}
          </h1>
          <div className="atl-botones atl-entra" style={{ '--i': 14 } as React.CSSProperties}>
            <Link
              href="/ingresar"
              className="atl-btn atl-btn-naranja"
              data-evento="clic_cta:atlantic_hero"
            >
              Crear mi cuenta
            </Link>
            <Link href="/puntaje" className="atl-btn">
              Calcula tu puntaje gratis
            </Link>
          </div>
        </div>
        <Cordillera className="atl-cordillera" />
        <a href="#datos" className="atl-scroll" aria-label="Bajar a los datos">
          <Chevron />
        </a>
      </section>

      <main>
        <Cinta />
        <Escena />
        <Datos datos={datos} />
        <Pasos />
        <Asistente />
        <Planes />
        <Garantia />
        <Preguntas />
        <Cierre />
      </main>

      <footer className="atl-pie">
        <p className="atl-mono">{MARCA}</p>
        <p className="atl-tenue atl-chico">
          Herramienta de información: no es asesoría migratoria ni representación legal. No estamos
          afiliados al Gobierno de Canadá ni a IRCC.
        </p>
        <p className="atl-mono atl-pie-enlaces">
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/privacidad">Privacidad</Link>
        </p>
      </footer>
    </div>
  )
}
