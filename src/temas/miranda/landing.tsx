import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import { bodoni, gotica, playfair, serif } from './fuente'
import { Arce, Estrella, Maleta, Mapa, Tren } from './ilustraciones'
import './miranda.css'
import { Garantia, Planes, Preguntas, Proyectos, Rondas, Sello, Ventaja } from './secciones'

function Barra() {
  return (
    <header className="m-barra">
      <p className="m-lugar">Ottawa, CA</p>
      <Link href="/" className="m-marca">
        {MARCA}
      </Link>
      <details className="m-menu">
        <summary aria-label="Menú">
          <span aria-hidden>☰</span>
        </summary>
        <nav aria-label="Principal">
          <a href="#como">Cómo funciona</a>
          <a href="#planes">Planes</a>
          <a href="#preguntas">Preguntas</a>
          <Link href="/ingresar">Ingresar</Link>
        </nav>
      </details>
    </header>
  )
}

function Portada() {
  return (
    <section className="m-franja">
      <div className="m-lado">
        <Maleta />
      </div>
      <div className="m-centro">
        <p className="m-sec">
          <Estrella className="m-estrella" /> De cero hasta aterrizar en Canadá
        </p>
        <h1 className="m-titular">Tu camino a Canadá</h1>
        <p className="m-sub">Con las reglas oficiales y sin inventos.</p>
      </div>
      <div className="m-lado">
        <Mapa />
        <Tren />
      </div>
    </section>
  )
}

function Presentacion() {
  return (
    <section className="m-seccion m-presenta">
      <div className="m-columnas">
        <p>
          Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil, también las poco
          comunes, y qué hacer primero. Cada número sale de las tablas oficiales con su fuente y su
          fecha, y ninguno lo inventa una máquina.
        </p>
        <p>
          Si tu perfil es difícil, nunca verás un simple «no calificas»: verás la escalera de pasos
          para subir. Y si prefieres hablar con una persona, el asistente te pasa con ella.
        </p>
      </div>
      <div>
        <h2 className="m-h2">Tu ruta, hoja por hoja</h2>
        <p className="m-enlaces">
          <Link href="/ingresar" className="m-enlace" data-evento="clic_cta:miranda_hero">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="m-enlace">
            Calcula tu puntaje gratis
          </Link>
        </p>
      </div>
    </section>
  )
}

function Banner({ palabra, clase }: { palabra: string; clase: string }) {
  return (
    <div className="m-banner" aria-hidden>
      <p className={clase}>{palabra}</p>
    </div>
  )
}

function Pie() {
  return (
    <footer className="m-pie">
      <div>
        <Arce />
        <p>
          {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
        </p>
      </div>
      <div>
        <p>No estamos afiliados al Gobierno de Canadá ni a IRCC.</p>
        <p>
          <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
        </p>
      </div>
    </footer>
  )
}

/** Miranda: periódico de antaño sobre cartulina cálida, con banners enormes y sello postal. */
export function LandingMiranda({ datos }: { datos: DatosLanding }) {
  return (
    <div
      className={`miranda ${bodoni.variable} ${playfair.variable} ${serif.variable} ${gotica.variable}`}
    >
      <Barra />
      <main className="m-pagina">
        <Portada />
      </main>
      <Banner palabra="Canadá" clase="m-banner-canada" />
      <div className="m-pagina">
        <Presentacion />
        <Proyectos datos={datos} />
        <Rondas datos={datos} />
      </div>
      <Banner palabra="Ruta" clase="m-banner-ruta" />
      <div className="m-pagina">
        <Ventaja />
        <Planes />
        <Garantia />
        <Preguntas />
        <Sello />
      </div>
      <Pie />
    </div>
  )
}
