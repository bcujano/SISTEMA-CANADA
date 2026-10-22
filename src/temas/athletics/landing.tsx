import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import './athletics.css'
import './secciones.css'
import { cormorant, inter } from './fuente'
import { HojaLinea, HojaTextura } from './hoja'
import { Datos, Garantia, Indice, Pasos, Planes, Preguntas, Ventaja } from './secciones'

/** Monografía sobre terciopelo negro: serif ligera, hairlines y una sola mancha de color. */
export function LandingAthletics({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`athletics ${cormorant.variable} ${inter.variable}`}>
      <header className="ath-nav">
        <Link href="/" className="ath-marca">
          {MARCA}
        </Link>
        <nav aria-label="Principal" className="ath-enlaces">
          <a href="#vias">Puertas</a>
          <a href="#datos">Datos</a>
          <a href="#planes">Planes</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
      </header>

      <section className="ath-hero">
        <HojaTextura className="ath-hoja" />
        <h1 className="ath-h1">Tu camino a Canadá, con las reglas oficiales y sin inventos.</h1>
        <p className="ath-sub">
          Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil, también las poco
          comunes, y qué hacer primero.
        </p>
        <div className="ath-botones">
          <Link href="/ingresar" className="ath-boton" data-evento="clic_cta:athletics_hero">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="ath-boton ath-vacio">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </section>

      <main>
        <Indice />
        <Datos datos={datos} />
        <Pasos />
        <Ventaja />
        <Planes />
        <Garantia />
        <Preguntas />
        <section className="ath-seccion ath-cierre">
          <h2 className="ath-h1">Tu viaje empieza aquí.</h2>
          <Link href="/ingresar" className="ath-boton" data-evento="clic_cta:athletics_final">
            Crear mi cuenta
          </Link>
        </section>
      </main>

      <footer className="ath-pie">
        <HojaLinea className="ath-hoja-pie" />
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
