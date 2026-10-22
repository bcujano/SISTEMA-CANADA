import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import { anton, dmSans } from './fuente'
import './caldera.css'
import './caldera-secciones.css'
import './caldera-escenas.css'
import './caldera-heroe.css'
import './caldera-cierre.css'
import './caldera-resp.css'
import { Cifras, Rondas } from './datos'
import { Halftone, Montana } from './motivos'
import { Movimiento } from './movimiento'
import { Pasos, Vias } from './pasos'
import { Asistente, Cierre, Cordillera, Garantia, Planes, Preguntas } from './resto'

const VIAS = ['Express Entry', 'Nominación provincial', 'Estudio', 'Trabajo', 'Francés', 'Pilotos']

function Nav() {
  return (
    <nav className="c-nav" aria-label="Principal">
      <Link href="/" className="c-logo">
        <Montana className="c-logo-i" />
        {MARCA}
      </Link>
      <div className="c-nav-enlaces">
        <a href="#como">Cómo funciona</a>
        <a href="#planes">Planes</a>
        <a href="#preguntas">Preguntas</a>
        <Link href="/ingresar">Ingresar</Link>
      </div>
      <Link href="/puntaje" className="c-boton c-boton-ember c-boton-chico">
        Mi puntaje
      </Link>
    </nav>
  )
}

const PALABRAS = ['Tu', 'camino', 'a']

function Heroe() {
  return (
    <header className="c-heroe">
      <p className="c-tag c-sulfur c-entra" style={{ '--i': 0 } as React.CSSProperties}>
        De cero hasta aterrizar en Canadá
      </p>
      <h1 className="c-display">
        {PALABRAS.map((p, i) => (
          <span key={p} className="c-pal">
            <span style={{ '--i': i + 1 } as React.CSSProperties}>{p}</span>
          </span>
        ))}
        <span className="c-pal c-display-e">
          <span style={{ '--i': 4 } as React.CSSProperties}>Canadá</span>
        </span>
      </h1>
      <div className="c-heroe-fila">
        <div className="c-heroe-txt c-entra" style={{ '--i': 5 } as React.CSSProperties}>
          <p className="c-sub">
            Tu camino a Canadá, con las reglas oficiales y sin inventos. Descubre cuántos puntos
            tienes hoy, qué puertas se abren para tu perfil y qué hacer primero.
          </p>
          <div className="c-botones">
            <Link
              href="/ingresar"
              className="c-boton c-boton-ember c-boton-mag"
              data-evento="clic_cta:caldera_hero"
            >
              Crear mi cuenta
            </Link>
            <Link href="/puntaje" className="c-boton c-boton-borde">
              Calcula tu puntaje gratis
            </Link>
          </div>
        </div>
        <div className="c-entra c-entra-bloque" style={{ '--i': 3 } as React.CSSProperties}>
          <Halftone />
        </div>
      </div>
    </header>
  )
}

/** Caldera: fuego de forja sobre caliza cálida; héroe con bloque halftone, cifras en tarjetas ember. */
export function LandingCaldera({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`caldera ${anton.variable} ${dmSans.variable}`}>
      <Movimiento />
      <div className="c-pagina">
        <Nav />
        <Heroe />
      </div>
      <Vias lista={VIAS} />
      <div className="c-pagina">
        <Cifras datos={datos} />
      </div>
      <Pasos />
      <div className="c-pagina">
        <Rondas datos={datos} />
        <Asistente />
      </div>
      <Cordillera />
      <div className="c-pagina">
        <Planes />
        <Garantia />
        <Preguntas />
      </div>
      <Cierre />
    </div>
  )
}
