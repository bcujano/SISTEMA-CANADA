import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import './athletics.css'
import './secciones.css'
import './recorrido.css'
import './cierre.css'
import { Asistente, Cierre, Garantia, Planes, Preguntas } from './cierre'
import { cormorant, inter } from './fuente'
import { HojaLinea, HojaTextura } from './hoja'
import { Brillo } from './movimiento'
import { Cinta, Datos, Indice, Palabras, Pasos } from './secciones'

/** Monografía sobre terciopelo negro: serif ligera, hairlines y una sola mancha de color. */
export function LandingAthletics({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`athletics ${cormorant.variable} ${inter.variable}`}>
      <Brillo />
      <header className="ath-nav">
        <Link href="/" className="ath-marca">
          {MARCA}
        </Link>
        <nav aria-label="Principal" className="ath-enlaces">
          <a href="#vias">Puertas</a>
          <a href="#datos">Datos</a>
          <a href="#planes">Planes</a>
          <a href="#preguntas">Preguntas</a>
          <Link href="/ingresar">Ingresar</Link>
        </nav>
      </header>

      <section className="ath-hero">
        <div className="ath-hoja-c">
          <HojaTextura uid="h" className="ath-hoja" />
        </div>
        <svg className="ath-giro" viewBox="0 0 200 200" aria-hidden>
          <defs>
            <path id="ath-circ-h" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" />
          </defs>
          <text>
            <textPath href="#ath-circ-h" textLength="495" lengthAdjust="spacing">
              reglas oficiales · sin inventos ·
            </textPath>
          </text>
        </svg>
        <div className="ath-hero-txt">
          <h1 className="ath-h1">
            <Palabras texto="Tu camino a Canadá, con las reglas oficiales y sin inventos." />
          </h1>
          <p className="ath-sub ath-entra" style={{ '--e': '1.1s' } as React.CSSProperties}>
            Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil, también las
            poco comunes, y qué hacer primero.
          </p>
          <div className="ath-botones ath-entra" style={{ '--e': '1.3s' } as React.CSSProperties}>
            <Link href="/ingresar" className="ath-boton" data-evento="clic_cta:athletics_hero">
              Crear mi cuenta
            </Link>
            <Link href="/puntaje" className="ath-boton ath-vacio">
              Calcula tu puntaje gratis
            </Link>
          </div>
        </div>
        <ol className="ath-mini ath-entra" style={{ '--e': '1.5s' } as React.CSSProperties}>
          <li>A Express Entry</li>
          <li>B Provincias</li>
          <li>C Estudio y trabajo</li>
          <li>D Vías poco comunes</li>
        </ol>
      </section>

      <main>
        <Cinta />
        <Indice />
        <Pasos />
        <Datos datos={datos} />
        <Asistente />
        <Planes />
        <Garantia />
        <Preguntas />
        <Cierre />
      </main>

      <footer className="ath-pie">
        <HojaLinea className="ath-hoja-pie-ico" />
        <p>
          Herramienta de información: no es asesoría migratoria ni representación legal. No estamos
          afiliados al Gobierno de Canadá ni a IRCC.
        </p>
        <p className="ath-pie-enlaces">
          <span>{MARCA}</span>
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/privacidad">Privacidad</Link>
        </p>
      </footer>
    </div>
  )
}
