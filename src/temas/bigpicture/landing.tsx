import Link from 'next/link'
import type { CSSProperties } from 'react'
import { MARCA } from '@/lib/marca'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Cargador, Interaccion, NavPildora } from './cliente'
import { interTight, jetbrains, rockSalt } from './fuente'
import {
  CapaCielo,
  CapaColinas,
  CapaVallas,
  CirculoMano,
  Destello,
  DivisorDestellos,
  Hoja,
  Sello,
} from './ilustracion'
import { MapaCanada } from './ilustracion2'
import { Linea } from './linea'
import { Datos, Pasos } from './secciones'
import { Asistente, Garantia, Planes, Preguntas } from './secciones2'
import './bigpicture.css'
import './bp-heroe.css'
import './bp-secciones.css'
import './bp-secciones2.css'
import './bp-mov.css'
import './bp-cierre.css'
import './bp-preguntas.css'

function Logo({ pie }: { pie?: boolean }) {
  return (
    <div className={`logo${pie ? ' en-pie' : ''}`}>
      <span>{MARCA}</span>
      <span>Te guiamos</span>
      <span>Paso a paso</span>
    </div>
  )
}

function Heroe() {
  return (
    <header className="heroe" id="inicio">
      <div className="heroe-img">
        <Paralaje className="capa" velocidad={0.04}>
          <CapaCielo />
        </Paralaje>
        <Paralaje className="capa" velocidad={0.1}>
          <CapaColinas />
        </Paralaje>
        <Paralaje className="capa" velocidad={0.2}>
          <CapaVallas />
        </Paralaje>
        <div className="hoja-flota" aria-hidden>
          <Hoja />
        </div>
        <Destello style={{ left: '18%', top: '24%' }} />
        <Destello style={{ left: '76%', top: '16%', animationDelay: '0.8s' }} />
        <Destello style={{ left: '88%', top: '46%', animationDelay: '1.6s' }} />
        <div className="etiquetas">
          <span>Reglas_oficiales</span>
          <span>Vías_migratorias</span>
          <span>Quito → Canadá</span>
        </div>
        <div className="heroe-sello">
          <Sello texto="DATOS OFICIALES · FUENTE Y FECHA · " />
        </div>
      </div>
      <h1 className="heroe-titulo" aria-label="Tu camino a Canadá, sin inventos">
        <Linea t="TU CAMINO" n={9} d={1.1} />
        <Linea t="A CANADÁ," n={9} d={1.3} />
        <Linea t="SIN INVENTOS" n={11} d={1.5} />
      </h1>
      <div className="heroe-pie">
        <p className="cuerpo">
          Tu camino a Canadá, con las reglas oficiales y sin inventos. Descubre cuántos puntos
          tienes hoy y qué hacer primero.
        </p>
        <div className="botones">
          <Link href="/ingresar" className="boton" data-evento="clic_cta:bigpicture_hero">
            <span>Crear mi cuenta</span>
          </Link>
          <Link href="/puntaje" className="boton claro">
            <span>Calcula tu puntaje gratis</span>
          </Link>
        </div>
        <p className="baja" aria-hidden>
          Desliza hacia abajo <i />
        </p>
      </div>
    </header>
  )
}

function Manifiesto() {
  return (
    <section className="manifiesto">
      <p className="etq">[00-07 INTRODUCCIÓN]</p>
      <Revelar>
        <p className="cuerpo centro">
          Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil —también las poco
          comunes— y qué hacer primero. Con{' '}
          <span className="mano">
            reglas oficiales
            <CirculoMano />
          </span>
          , fecha y fuente en cada número.
        </p>
      </Revelar>
      <Revelar style={{ '--rv-y': '0px' } as CSSProperties}>
        <p className="display-p">
          <Linea t="TUS PUERTAS" n={12} />
        </p>
        <p className="display-p">
          <Linea t="AL * NUEVO" n={11} />
        </p>
        <p className="display-p">
          <Linea t="SIN ATAJOS" n={10} d={0.1} />
        </p>
      </Revelar>
      <DivisorDestellos />
    </section>
  )
}

const VIAS = ['EXPRESS ENTRY', 'PROVINCIAS', 'ESTUDIO', 'TRABAJO', 'FRANCÉS', 'VÍAS POCO COMUNES']

export function Cinta({ lenta }: { lenta?: boolean }) {
  const tira = VIAS.flatMap((v) => [<span key={v}>{v}</span>, <Destello key={`${v}-d`} blanca />])
  return (
    <div className="banda" aria-hidden>
      <div className="mq" style={{ '--mq-t': lenta ? '60s' : '40s' } as CSSProperties}>
        <div className="mq-pista">
          <div className="banda-tira">{tira}</div>
          <div className="banda-tira">{tira}</div>
        </div>
      </div>
    </div>
  )
}

function Cierre() {
  return (
    <section className="cierre" id="cierre">
      <div className="cierre-mapa" aria-hidden>
        <Paralaje velocidad={0.08}>
          <MapaCanada claro />
        </Paralaje>
      </div>
      <p className="etq">[07-07 EMPIEZA]</p>
      <Revelar style={{ '--rv-y': '0px' } as CSSProperties}>
        <p className="display-p">
          <Linea t="TU VIAJE" n={10} />
        </p>
        <p className="display-p">
          <Linea t="EMPIEZA AQUÍ" n={11} d={0.12} />
        </p>
      </Revelar>
      <Link href="/ingresar" className="boton blanco" data-evento="clic_cta:bigpicture_final">
        <span>Crear mi cuenta</span>
      </Link>
      <div className="cierre-sello">
        <Sello texto="TU CAMINO A CANADÁ · SIN INVENTOS · " claro />
      </div>
    </section>
  )
}

function Pie() {
  return (
    <footer className="pie">
      <DivisorDestellos blancas />
      <div className="pie-cols">
        <Logo pie />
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
      <Cargador />
      <Interaccion />
      <Logo />
      <NavPildora />
      <Heroe />
      <div className="papel">
        <Manifiesto />
        <Pasos />
        <Datos datos={datos} />
        <Cinta />
        <Asistente />
        <Planes />
        <Garantia />
        <Preguntas />
      </div>
      <Cierre />
      <Pie />
    </div>
  )
}
