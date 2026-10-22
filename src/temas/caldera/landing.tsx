import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import { anton, dmSans } from './fuente'
import './caldera.css'
import { Arce, Halftone, Montana } from './motivos'
import { Cifras, Garantia, Pasos, Planes, Preguntas, Rondas, Ventaja, VIAS } from './secciones'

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
      </div>
      <Link href="/ingresar" className="c-boton c-boton-ember c-boton-chico">
        Crear mi cuenta
      </Link>
    </nav>
  )
}

function Heroe() {
  return (
    <header className="c-heroe">
      <p className="c-tag c-sulfur">De cero hasta aterrizar en Canadá</p>
      <h1 className="c-display">
        Tu camino a <span className="c-display-e">Canadá</span>
      </h1>
      <div className="c-heroe-fila">
        <div className="c-heroe-txt">
          <p className="c-sub">
            Tu camino a Canadá, con las reglas oficiales y sin inventos. Descubre cuántos puntos
            tienes hoy, qué puertas se abren para tu perfil y qué hacer primero.
          </p>
          <div className="c-botones">
            <Link
              href="/ingresar"
              className="c-boton c-boton-ember"
              data-evento="clic_cta:caldera_hero"
            >
              Crear mi cuenta
            </Link>
            <Link href="/puntaje" className="c-boton c-boton-borde">
              Calcula tu puntaje gratis
            </Link>
          </div>
        </div>
        <Halftone />
      </div>
    </header>
  )
}

function Vias() {
  return (
    <section className="c-vias" aria-label="Vías que revisamos">
      {VIAS.map((v) => (
        <p key={v}>{v}</p>
      ))}
    </section>
  )
}

function Cierre() {
  return (
    <section className="c-oscura" id="cierre">
      <Arce className="c-arce" />
      <h2 className="c-h2 c-blanco">Tu viaje empieza aquí</h2>
      <form action="/ingresar" method="get" className="c-form">
        <input
          type="email"
          name="correo"
          autoComplete="email"
          placeholder="Tu correo"
          aria-label="Tu correo"
          className="c-input"
        />
        <button
          type="submit"
          className="c-boton c-boton-ember"
          data-evento="clic_cta:caldera_final"
        >
          Crear mi cuenta
        </button>
      </form>
      <footer className="c-pie">
        <p>
          {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
          No estamos afiliados al Gobierno de Canadá ni a IRCC.
        </p>
        <p>
          <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
        </p>
      </footer>
    </section>
  )
}

/** Caldera: fuego de forja sobre caliza cálida; héroe con bloque halftone, cifras en tarjetas ember. */
export function LandingCaldera({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`caldera ${anton.variable} ${dmSans.variable}`}>
      <div className="c-pagina">
        <Nav />
        <Heroe />
        <Vias />
        <Cifras datos={datos} />
        <Rondas datos={datos} />
        <Pasos />
        <Ventaja />
        <Planes />
        <Garantia />
        <Preguntas />
      </div>
      <Cierre />
    </div>
  )
}
