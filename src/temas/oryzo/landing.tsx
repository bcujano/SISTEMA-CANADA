import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { Brillo } from './brillo'
import { Datos } from './datos'
import { Escena, type Paso } from './escena'
import { inter } from './fuente'
import { Hoja3D } from './hoja'
import './oryzo.css'
import './hoja.css'
import './oryzo-2.css'
import './oryzo-3.css'
import './oryzo-4.css'
import './oryzo-5.css'
import { Mesa } from './mesa'
import { Nav } from './nav'
import { Asistente, Cierre, Garantia, Pie, Planes, Preguntas } from './secciones'

const PASOS: Paso[] = [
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

const TITULAR = 'Tu camino a Canadá, con las reglas oficiales y sin inventos.'

function Letras({ texto }: { texto: string }) {
  let n = 0
  return (
    <>
      {texto.split(' ').map((w) => (
        <span key={w} className="oz-palabra-bloque">
          {w.split('').map((c) => (
            <span
              key={`${w}${c}${n}`}
              className="oz-letra"
              style={{ animationDelay: `${0.1 + n++ * 0.05}s` }}
            >
              {c}
            </span>
          ))}{' '}
        </span>
      ))}
    </>
  )
}

function Heroe({ datos }: { datos: DatosLanding }) {
  const r = datos.rondas[0]
  return (
    <header className="oz-heroe" id="intro">
      <Mesa />
      <p className="oz-wordmark">
        <Letras texto={MARCA} />
      </p>
      <div className="oz-tarjeta">
        <h1 className="oz-h1">
          {TITULAR.split(' ').map((w, i) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: texto fijo
              key={`${w}${i}`}
              className="oz-palabra"
              style={{ animationDelay: `${0.7 + i * 0.07}s` }}
            >
              {w}
            </span>
          ))}
        </h1>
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
      <p className="oz-baja" aria-hidden>
        Desliza para continuar
      </p>
    </header>
  )
}

/** Cuarto oscuro de producto: lienzo Walnut, texto Warm Cream, una hoja que gira bajo luz cálida. */
export function LandingOryzo({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`oryzo ${inter.variable}`}>
      <Brillo />
      <Nav marca={MARCA} />
      <main>
        <Heroe datos={datos} />
        <Datos datos={datos} />
        <Escena pasos={PASOS} />
        <Asistente />
        <Planes />
        <Garantia />
        <Preguntas />
        <Cierre />
      </main>
      <Pie />
    </div>
  )
}
