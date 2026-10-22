import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import './atlantic.css'
import './secciones.css'
import './responsivo.css'
import { inter, mono } from './fuente'
import { Arce, Chevron } from './motivos'
import { Ola } from './ola'
import { Datos, Garantia, Pasos, Planes, Pregon, Preguntas, Ventaja } from './secciones'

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

/** Observatorio de medianoche: el titular es el héroe, sobre un campo de puntos que respira. */
export function LandingAtlantic({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`atlantic ${inter.variable} ${mono.variable}`}>
      <section className="atl-hero">
        <Ola />
        <Nav />
        <div className="atl-hero-cuerpo">
          <p className="atl-mono atl-tenue">De cero hasta aterrizar en Canadá</p>
          <h1 className="atl-h1">
            Tu <b className="atl-cobalto">camino</b> a <b className="atl-cobalto">Canadá</b>, con
            las reglas <b className="atl-cobalto">oficiales</b> y sin inventos.
          </h1>
          <div className="atl-botones">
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
        <a href="#datos" className="atl-scroll" aria-label="Bajar a los datos">
          <Chevron />
        </a>
      </section>

      <main>
        <Pregon />
        <Datos datos={datos} />
        <Pasos />
        <Ventaja />
        <Planes />
        <Garantia />
        <Preguntas />
        <section className="atl-seccion atl-cierre">
          <Arce className="atl-arce" />
          <h2 className="atl-h1">
            Tu viaje <b className="atl-cobalto">empieza</b> aquí
          </h2>
          <Link
            href="/ingresar"
            className="atl-btn atl-btn-naranja"
            data-evento="clic_cta:atlantic_final"
          >
            Crear mi cuenta
          </Link>
        </section>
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
