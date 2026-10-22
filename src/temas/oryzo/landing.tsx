import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { inter } from './fuente'
import { Hoja3D } from './hoja'
import './oryzo.css'
import { Mesa } from './mesa'
import { Nav } from './nav'
import { Cierre, Garantia, Pie, Planes, Preguntas, Ventaja } from './secciones'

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

function Heroe({ datos }: { datos: DatosLanding }) {
  const r = datos.rondas[0]
  return (
    <header className="oz-heroe" id="intro">
      <Mesa />
      <p className="oz-wordmark">{MARCA}</p>
      <div className="oz-tarjeta">
        <h1 className="oz-h1">Tu camino a Canadá, con las reglas oficiales y sin inventos.</h1>
        <hr />
        <p className="oz-etq">
          {r
            ? `Última ronda · ${categoriaEnEspanol(r.categoria)} · corte ${r.corte}`
            : 'De cero hasta aterrizar en Canadá'}
        </p>
        <div className="oz-botones">
          <Link href="/ingresar" className="oz-btn oz-lleno" data-evento="clic_cta:oryzo_hero">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="oz-btn oz-contorno">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </div>
      <a href="#features" className="oz-video" aria-label="Ver cómo funciona">
        <span className="oz-video-hoja">
          <Hoja3D id="oz-v" />
        </span>
        <span className="oz-video-t">
          <span className="oz-play" aria-hidden />
          Cómo funciona
        </span>
      </a>
    </header>
  )
}

function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  return (
    <section className="oz-seccion oz-datos" aria-label="Datos reales">
      <p className="oz-etq">Datos reales, no promesas</p>
      <div className="oz-cifras">
        {[
          [miles(datos.rondasTotal), 'rondas de Express Entry registradas'],
          [miles(cifras.empleadores), 'empleadores con permiso para contratar del extranjero'],
          [miles(cifras.avisos), `avisos de empleo en ${cifras.meses} meses`],
        ].map(([n, t]) => (
          <div key={t}>
            <p className="oz-num">{n}</p>
            <p className="oz-etq">{t}</p>
          </div>
        ))}
      </div>
      {datos.rondas.length > 0 && (
        <ul className="oz-rondas">
          {datos.rondas.map((x) => (
            <li key={x.etiqueta}>
              <span>{categoriaEnEspanol(x.categoria)}</span>
              <span>
                {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
              </span>
              <span className="oz-corte">{x.corte}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="oz-etq oz-fuente">
        Fuente: Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
      </p>
    </section>
  )
}

/** Sección «vacío»: 100vh, la hoja al centro, titular a la izquierda y cuerpo a la derecha. */
function Vacio({ p, i }: { p: (typeof PASOS)[number]; i: number }) {
  return (
    <section className="oz-vacio" id={i === 0 ? 'features' : undefined}>
      <h2 className="oz-h2">
        <span className="oz-etq">Paso {p.n}</span>
        <br />
        {p.t}
      </h2>
      <Hoja3D id={`oz-p${i}`} />
      <p className="oz-cuerpo">{p.d}</p>
    </section>
  )
}

/** Cuarto oscuro de producto: lienzo Walnut, texto Warm Cream, una hoja que gira bajo luz cálida. */
export function LandingOryzo({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`oryzo ${inter.variable}`}>
      <Nav marca={MARCA} />
      <main>
        <Heroe datos={datos} />
        <Datos datos={datos} />
        {PASOS.map((p, i) => (
          <Vacio key={p.n} p={p} i={i} />
        ))}
        <Ventaja />
        <Planes />
        <Garantia />
        <Preguntas />
        <Cierre />
      </main>
      <Pie />
    </div>
  )
}
