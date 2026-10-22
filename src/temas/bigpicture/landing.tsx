import Link from 'next/link'
import type { CSSProperties } from 'react'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import { interTight, jetbrains, rockSalt } from './fuente'
import { CirculoMano, DivisorDestellos, Globo, Paisaje } from './ilustracion'
import { Datos, Garantia, Pasos, Planes, Preguntas, Ventaja } from './secciones'
import './bigpicture.css'

const c = (n: number) => ({ '--c': n }) as CSSProperties

function Nav() {
  return (
    <>
      <div className="logo">
        <span>{MARCA}</span>
        <span>Te guiamos</span>
        <span>Paso a paso</span>
      </div>
      <nav className="nav" aria-label="Principal">
        <a href="#inicio" className="activo">
          INICIO
        </a>
        <a href="#como">VÍAS</a>
        <a href="#planes">PLANES</a>
        <Link href="/ingresar">CONTACTO</Link>
      </nav>
    </>
  )
}

function Heroe() {
  return (
    <header className="heroe" id="inicio">
      <div className="heroe-img">
        <Paisaje />
      </div>
      <h1 className="heroe-titulo" aria-label="Tu camino a Canadá, sin inventos">
        <span className="display" style={c(9)}>
          TU CAMINO
        </span>
        <span className="display" style={c(9)}>
          A CANADÁ,
        </span>
        <span className="display" style={c(11)}>
          SIN INVENTOS
        </span>
      </h1>
      <div className="heroe-pie">
        <p className="cuerpo">
          Tu camino a Canadá, con las reglas oficiales y sin inventos. Descubre cuántos puntos
          tienes hoy y qué hacer primero.
        </p>
        <div className="botones">
          <Link href="/ingresar" className="boton" data-evento="clic_cta:bigpicture_hero">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="boton claro">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </div>
    </header>
  )
}

function Manifiesto() {
  return (
    <section className="manifiesto">
      <p className="etq">[00-07 INTRODUCCIÓN]</p>
      <p className="cuerpo centro">
        Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil —también las poco
        comunes— y qué hacer primero. Con{' '}
        <span className="mano">
          reglas oficiales
          <CirculoMano />
        </span>
        , fecha y fuente en cada número.
      </p>
      <p className="display" style={c(12)}>
        TUS PUERTAS
      </p>
      <p className="display" style={c(11)}>
        AL <Globo /> NUEVO
      </p>
      <p className="display" style={c(10)}>
        SIN ATAJOS
      </p>
      <DivisorDestellos />
    </section>
  )
}

function Cierre() {
  return (
    <section className="sec cierre">
      <p className="etq">[07-07 EMPIEZA]</p>
      <p className="display" style={c(10)}>
        TU VIAJE
      </p>
      <p className="display" style={c(11)}>
        EMPIEZA AQUÍ
      </p>
      <Link href="/ingresar" className="boton" data-evento="clic_cta:bigpicture_final">
        Crear mi cuenta
      </Link>
    </section>
  )
}

function Pie() {
  return (
    <footer className="pie">
      <div className="pie-cols">
        <div className="logo en-pie">
          <span>{MARCA}</span>
          <span>Te guiamos</span>
          <span>Paso a paso</span>
        </div>
        <p>© Quito / Canadá</p>
        <p className="etq">[HERRAMIENTA DE INFORMACIÓN]</p>
      </div>
      <p className="aviso">
        Herramienta de información y organización basada en fuentes oficiales del Gobierno de
        Canadá. No es asesoría migratoria ni representación legal. No estamos afiliados al Gobierno
        de Canadá ni a IRCC.
      </p>
      <p className="aviso">
        <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
      </p>
    </footer>
  )
}

export function LandingBigpicture({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`bigpicture ${interTight.variable} ${jetbrains.variable} ${rockSalt.variable}`}>
      <Nav />
      <Heroe />
      <div className="papel">
        <Manifiesto />
        <Datos datos={datos} />
        <Pasos />
        <Ventaja />
        <Planes />
        <Garantia />
        <Preguntas />
        <Cierre />
      </div>
      <Pie />
    </div>
  )
}
