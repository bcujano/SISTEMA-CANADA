import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { geist, geistMono } from './fuente'
import { HojaArce, Icono, Isometrica } from './ilustracion'
import { Cierre, Garantia, Pasos, Planes, Preguntas, Ventaja } from './secciones'
import './timescale.css'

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

function Heroe() {
  return (
    <section id="inicio" className="seccion rejilla-puntos heroe">
      <div className="ancho heroe-cols">
        <div>
          <p className="mono-etq">PLANO 01 · DE CERO HASTA ATERRIZAR EN CANADÁ</p>
          <h1 className="h1">
            Tu camino a
            <span className="ultima">
              <span className="eco" aria-hidden>
                Canadá
              </span>
              Canadá,
            </span>
            con las reglas oficiales y sin inventos.
          </h1>
          <p className="cuerpo">
            Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil, también las
            poco comunes, y qué hacer primero.
          </p>
          <div className="botones">
            <Link href="/ingresar" className="btn btn-negro" data-evento="clic_cta:timescale_hero">
              Crear mi cuenta
            </Link>
            <Link href="/puntaje" className="btn btn-borde">
              Calcula tu puntaje gratis
            </Link>
          </div>
        </div>
        <div className="tarjeta sombra figura">
          <Isometrica />
        </div>
      </div>
    </section>
  )
}

function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras, rondas } = datos
  const items = [
    { n: miles(datos.rondasTotal), t: 'Rondas de Express Entry' },
    { n: miles(cifras.empleadores), t: 'Empleadores con permiso' },
    { n: miles(cifras.avisos), t: `Avisos en ${cifras.meses} meses` },
  ]
  return (
    <section className="seccion">
      <div className="ancho">
        <div className="logos">
          <span className="mono-etq">CONFIABLE CON DATOS DE…</span>
          <span>IRCC</span>
          <span>ESDC</span>
          <span>Statistics Canada</span>
        </div>
        <div className="banner sombra">
          {items.map((c) => (
            <div key={c.t}>
              <p className="cifra-xl">{c.n}</p>
              <p className="etq-may">{c.t}</p>
            </div>
          ))}
        </div>
        {rondas.length > 0 && (
          <div className="tarjeta sombra rondas">
            <p className="mono-etq">[ 01 · Últimas rondas de Express Entry · IRCC ]</p>
            <ul className="filas">
              {rondas.map((r) => (
                <li key={r.etiqueta} className="ronda">
                  <span>
                    <strong>{categoriaEnEspanol(r.categoria)}</strong>
                    <span className="sec">
                      {' '}
                      · {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
                    </span>
                  </span>
                  <span className="cifra-n" title="Puntaje de corte">
                    {r.corte}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mono-etq fuente-dato">
          Datos abiertos del Gobierno de Canadá
          {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
        </p>
        <div className="cols-3 carac">
          {(['mapa', 'reloj', 'escudo'] as const).map((i, k) => (
            <div className="tarjeta sombra" key={i}>
              <Icono n={i} />
              <h3>{['Mapa de caminos', 'Radar de rondas', 'Reglas con fecha'][k]}</h3>
              <p className="sec">
                {
                  [
                    'Todas las vías para tu perfil, también las poco comunes.',
                    'Cortes e invitaciones de cada ronda, tal como las publica IRCC.',
                    'Cada regla con su fuente oficial y su fecha de verificación.',
                  ][k]
                }
              </p>
            </div>
          ))}
        </div>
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
      <Datos datos={datos} />
      <Pasos />
      <Ventaja />
      <Planes />
      <Garantia />
      <Preguntas />
      <Cierre copia={datos.copiaDel} />
    </div>
  )
}
