import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Plano } from './cliente'
import { geist, geistMono } from './fuente'
import { HojaArce, Isometrica } from './ilustracion'
import { Asistente, Pasos } from './secciones'
import { Cierre, Garantia, Planes, Preguntas } from './secciones2'
import './base.css'
import './heroe.css'
import './secciones.css'
import './cierre.css'
import './movimiento.css'

const FUENTES = ['IRCC', 'ESDC', 'Statistics Canada', 'Express Entry', 'Datos abiertos']

function Nav({ rondas }: { rondas: number }) {
  return (
    <header className="nav">
      <div className="ancho nav-fila">
        <a href="#inicio" className="logo">
          <HojaArce className="logo-hoja" />
          {MARCA}
        </a>
        <nav aria-label="Principal" className="nav-enlaces">
          <a href="#como">Cómo funciona</a>
          <a href="#planes">Planes</a>
          <a href="#garantia">Garantía</a>
        </nav>
        <span className="insignia">{miles(rondas)} rondas</span>
        <Link href="/ingresar" className="ghost">
          Ingresar
        </Link>
        <Link href="/ingresar" className="btn btn-negro peq">
          Crear mi cuenta
        </Link>
      </div>
    </header>
  )
}

const PALABRAS = ['con', 'las', 'reglas', 'oficiales', 'y', 'sin', 'inventos.']

function Heroe() {
  return (
    <Plano>
      <span className="medida medida-v" aria-hidden>
        N 45°25′
      </span>
      <div className="ancho heroe-cols">
        <div>
          <p className="mono-etq entra" style={{ ['--i' as string]: 0 }}>
            PLANO 01 · DE CERO HASTA ATERRIZAR EN CANADÁ
          </p>
          <h1
            className="h1"
            aria-label="Tu camino a Canadá, con las reglas oficiales y sin inventos."
          >
            <span className="linea" aria-hidden>
              {['Tu', 'camino', 'a'].map((w, i) => (
                <span className="pal" key={w} style={{ ['--i' as string]: i + 1 }}>
                  {w}
                </span>
              ))}
            </span>
            <span className="ultima" aria-hidden>
              <span className="eco">Canadá,</span>
              <span className="pal" style={{ ['--i' as string]: 4 }}>
                Canadá,
              </span>
            </span>
            <span className="linea resto" aria-hidden>
              {PALABRAS.map((w, i) => (
                <span className="pal" key={w} style={{ ['--i' as string]: i + 5 }}>
                  {w}
                </span>
              ))}
            </span>
          </h1>
          <p className="cuerpo entra" style={{ ['--i' as string]: 12 }}>
            Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil, también las
            poco comunes, y qué hacer primero.
          </p>
          <div className="botones entra" style={{ ['--i' as string]: 13 }}>
            <Link href="/ingresar" className="btn btn-negro" data-evento="clic_cta:timescale_hero">
              <span>Crear mi cuenta</span>
            </Link>
            <Link href="/puntaje" className="btn btn-borde">
              <span>Calcula tu puntaje gratis</span>
            </Link>
          </div>
        </div>
        <div className="tarjeta sombra figura flota">
          <Isometrica />
        </div>
      </div>
    </Plano>
  )
}

function Cinta() {
  const fila = (
    <span className="cinta-fila">
      {FUENTES.map((f) => (
        <span key={f}>
          {f} <HojaArce className="cinta-hoja" />
        </span>
      ))}
    </span>
  )
  return (
    <div className="cinta mq" aria-hidden>
      <div className="mq-pista" style={{ ['--mq-t' as string]: '28s' }}>
        {fila}
        {fila}
        {fila}
        {fila}
      </div>
    </div>
  )
}

function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras, rondas } = datos
  const items = [
    { n: datos.rondasTotal, t: 'Rondas de Express Entry' },
    { n: cifras.empleadores, t: 'Empleadores con permiso' },
    { n: cifras.avisos, t: `Avisos en ${cifras.meses} meses` },
  ]
  const tope = Math.max(1, ...rondas.map((r) => r.corte))
  return (
    <section className="seccion papel">
      <div className="ancho">
        <Revelar className="banner sombra">
          {items.map((c) => (
            <div key={c.t}>
              <p className="cifra-xl">
                <Contador valor={c.n} />
              </p>
              <p className="etq-may">{c.t}</p>
            </div>
          ))}
        </Revelar>
        {rondas.length > 0 && (
          <Revelar desde="izq" className="tarjeta sombra rondas">
            <p className="mono-etq">[ 01 · Últimas rondas de Express Entry · IRCC ]</p>
            <ul className="filas">
              {rondas.map((r) => (
                <li key={r.etiqueta} className="ronda">
                  <span className="ronda-txt">
                    <strong>{categoriaEnEspanol(r.categoria)}</strong>
                    <span className="sec">
                      {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
                    </span>
                    <span className="barra" style={{ width: `${(r.corte / tope) * 100}%` }} />
                  </span>
                  <span className="cifra-n" title="Puntaje de corte">
                    {r.corte}
                  </span>
                </li>
              ))}
            </ul>
          </Revelar>
        )}
        <p className="mono-etq fuente-dato">
          Datos abiertos del Gobierno de Canadá
          {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
        </p>
      </div>
    </section>
  )
}

export function LandingTimescale({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`timescale ${geist.variable} ${geistMono.variable}`}>
      <div className="anuncio">Acceso por invitación: hoy entras sin pagar y sin tarjeta.</div>
      <Nav rondas={datos.rondasTotal} />
      <Heroe />
      <Cinta />
      <Datos datos={datos} />
      <div className="regla" aria-hidden />
      <Pasos />
      <Asistente />
      <div className="regla" aria-hidden />
      <Planes />
      <Garantia />
      <Preguntas />
      <Cierre copia={datos.copiaDel} />
    </div>
  )
}
