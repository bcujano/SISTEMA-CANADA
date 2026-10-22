import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { Arce, Grano, Taza } from './ilustraciones'

const TITULO = 'Tu camino a Canadá, con las reglas oficiales y sin inventos.'

export function Nav() {
  return (
    <nav className="cf-nav" aria-label="Principal">
      <span className="cf-nav-izq">
        <a href="#datos">Datos</a>
        <a href="#como">Cómo funciona</a>
        <a href="#planes">Planes</a>
      </span>
      <span className="cf-logo">
        <Taza className="cf-logo-taza" />
        {MARCA}
      </span>
      <span className="cf-nav-der">
        <Link href="/puntaje" className="cf-buscar">
          Calcular puntaje
        </Link>
        <Link href="/ingresar" className="cf-ghost">
          Ingresar
        </Link>
      </span>
    </nav>
  )
}

/** Héroe: titular que se arma palabra por palabra y tarjetas de datos que flotan por capas. */
export function Hero({ datos }: { datos: DatosLanding }) {
  const r = datos.rondas[0]
  const tarjetas = [
    {
      c: 'i1',
      ini: 'EE',
      t: 'Express Entry',
      d: r
        ? `${categoriaEnEspanol(r.categoria)}: corte ${r.corte}, ${miles(r.invitaciones)} invitaciones el ${fechaLarga(r.fecha)}.`
        : `${miles(datos.rondasTotal)} rondas registradas con su corte.`,
    },
    {
      c: 'i2',
      ini: 'PN',
      t: 'Provincias',
      d: 'Programas provinciales con sus reglas oficiales y su fecha de verificación.',
    },
    {
      c: 'd1',
      ini: 'EM',
      t: 'Empleadores',
      d: `${miles(datos.cifras.empleadores)} con permiso para contratar del extranjero.`,
    },
    {
      c: 'd2',
      ini: 'AV',
      t: 'Avisos de empleo',
      d: `${miles(datos.cifras.avisos)} avisos leídos en ${datos.cifras.meses} meses.`,
    },
  ]
  return (
    <header className="cf-hero">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Grano key={i} className={`cf-lluvia cf-ll-${i}`} />
      ))}
      {tarjetas.map((t, i) => (
        <figure
          key={t.t}
          className={`cf-flota cf-${t.c}`}
          data-brillo
          style={{ '--k': i } as React.CSSProperties}
        >
          <div className="cf-flota-in">
            <span className="cf-avatar">{t.ini}</span>
            <figcaption>
              <strong>{t.t}</strong>
              <span>{t.d}</span>
            </figcaption>
          </div>
        </figure>
      ))}
      <div className="cf-hero-centro">
        <p className="cf-valor">
          <Arce className="cf-valor-arce" /> Información oficial, no promesas
        </p>
        <h1 aria-label={TITULO}>
          {TITULO.split(' ').map((w, i) => (
            <span key={w} className="cf-pal" aria-hidden>
              <span style={{ '--w': i } as React.CSSProperties}>{w}</span>
            </span>
          ))}
        </h1>
        <p className="cf-sub">
          Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil y qué hacer
          primero.
        </p>
        <div className="cf-botones">
          <Link href="/ingresar" className="cf-marigold cf-grande" data-evento="clic_cta:cafe_hero">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="cf-enlace">
            Calcula tu puntaje gratis
          </Link>
        </div>
        <p className="cf-micro">Acceso por invitación, hoy sin cobro.</p>
      </div>
    </header>
  )
}
