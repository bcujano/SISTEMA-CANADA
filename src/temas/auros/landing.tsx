import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import './auros.css'
import { Arce, Diagrama } from './diagrama'
import { Esfera } from './esfera'
import { dmSans } from './fuente'
import { Cierre, Pie, SeccionesFinales } from './secciones'

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

const VIAS = [
  {
    t: 'Express Entry',
    d: 'Tu puntaje con la cuenta oficial, las rondas recientes y qué te falta para llegar al corte.',
  },
  {
    t: 'Provincias',
    d: 'Los programas provinciales que buscan tu perfil y los pasos para que te nominen.',
  },
  {
    t: 'Estudio y trabajo',
    d: 'Permisos de estudio y de trabajo, y los empleadores que ya contrataron desde el extranjero.',
  },
]

const VENTAJAS = [
  'Un asistente que conoce tu caso y se presenta como asistente virtual automático; puedes pasar con una persona cuando quieras.',
  'Usa los cálculos oficiales y no inventa números: cada cifra trae su cuenta.',
  'Cita la fuente oficial y su fecha de verificación en cada regla.',
  'Nunca te ayuda a falsear información: estrategia agresiva sí, mentir nunca.',
]

function Nav() {
  return (
    <nav className="a-nav" aria-label="Principal">
      <Link href="/" className="a-logo">
        <Arce className="a-logo-arce" />
        {MARCA}
      </Link>
      <div className="a-nav-enlaces">
        <a href="#explora">Vías</a>
        <a href="#cifras">Datos</a>
        <a href="#pasos">Cómo funciona</a>
        <a href="#planes">Planes</a>
        <a href="#preguntas">Preguntas</a>
      </div>
      <Link href="/ingresar" className="a-boton a-boton-kelp a-boton-chico">
        Crear mi cuenta
      </Link>
    </nav>
  )
}

function Portada() {
  return (
    <header className="a-hero">
      <div className="a-orbe a-orbe-1" aria-hidden="true" />
      <div className="a-orbe a-orbe-2" aria-hidden="true" />
      <div className="a-orbe a-orbe-3" aria-hidden="true" />
      <Esfera />
      <Nav />
      <div className="a-hero-centro">
        <p className="a-etiqueta">De cero hasta aterrizar en Canadá</p>
        <h1 className="a-display">Tu camino a Canadá, con las reglas oficiales y sin inventos.</h1>
        <p className="a-sub">
          Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil —también las poco
          comunes— y qué hacer primero.
        </p>
        <div className="a-botones">
          <Link
            href="/ingresar"
            className="a-boton a-boton-aurora"
            data-evento="clic_cta:auros_hero"
          >
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="a-boton a-boton-borde">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </div>
    </header>
  )
}

function Explora() {
  return (
    <section className="a-seccion" id="explora">
      <p className="a-cinetico" aria-hidden="true">
        <span>Explora</span>
      </p>
      <div className="a-explora">
        <div className="a-vias">
          <p className="a-etiqueta">Explora tus tres vías</p>
          {VIAS.map((v) => (
            <article key={v.t} className="a-via">
              <div>
                <h3 className="a-h3">{v.t}</h3>
                <p>{v.d}</p>
              </div>
              <Link href="/ingresar" className="a-flecha" aria-label={`Explorar ${v.t}`}>
                ↗
              </Link>
            </article>
          ))}
        </div>
        <div className="a-molecula">
          <Diagrama />
          <p className="a-nota">Las diez provincias, conectadas por sus programas.</p>
        </div>
      </div>
    </section>
  )
}

function Cifras({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const fuente = `Datos abiertos del Gobierno de Canadá${
    datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''
  }`
  return (
    <section className="a-seccion" id="cifras">
      <div className="a-stats">
        <div>
          <p className="a-cifra">{miles(datos.rondasTotal)}</p>
          <p className="a-etiqueta-chica">Rondas de Express Entry revisadas</p>
        </div>
        <div>
          <p className="a-cifra">{miles(cifras.empleadores)}</p>
          <p className="a-etiqueta-chica">Empleadores con permiso para contratar</p>
        </div>
        <div>
          <p className="a-cifra">{miles(cifras.avisos)}</p>
          <p className="a-etiqueta-chica">Avisos en {cifras.meses} meses</p>
        </div>
      </div>
      {datos.rondas.length > 0 && (
        <div className="a-tarjeta a-rondas">
          <p className="a-etiqueta">Últimas rondas de Express Entry</p>
          <ul>
            {datos.rondas.map((x) => (
              <li key={x.etiqueta}>
                <div>
                  <p className="a-realce">{categoriaEnEspanol(x.categoria)}</p>
                  <p className="a-nota">
                    {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                  </p>
                </div>
                <p className="a-cifra a-cifra-med">{x.corte}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="a-nota a-fuente">Fuente: {fuente}</p>
    </section>
  )
}

function Pasos() {
  return (
    <section className="a-seccion" id="pasos">
      <p className="a-etiqueta">Cómo funciona</p>
      <h2 className="a-h2">Tres pasos, sin vueltas.</h2>
      <div className="a-tres">
        {PASOS.map((p) => (
          <article key={p.n} className="a-tarjeta">
            <p className="a-cifra a-cifra-med">{p.n}</p>
            <h3 className="a-h3">{p.t}</h3>
            <p>{p.d}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Ventaja() {
  return (
    <section className="a-seccion">
      <p className="a-etiqueta">Tu ventaja</p>
      <h2 className="a-h2">Un asistente que sabe de tu caso y no inventa nada.</h2>
      <ul className="a-ventajas">
        {VENTAJAS.map((x) => (
          <li key={x} className="a-tarjeta">
            {x}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Landing «Auros»: terminal abisal fintech con una esfera de partículas como firma. */
export function LandingAuros({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`auros ${dmSans.variable}`}>
      <Portada />
      <Explora />
      <Cifras datos={datos} />
      <Pasos />
      <Ventaja />
      <SeccionesFinales />
      <Cierre />
      <Pie />
    </div>
  )
}
