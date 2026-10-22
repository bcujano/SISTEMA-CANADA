import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { bodoni, gotica, playfair, serif } from './fuente'
import { Estrella, Maleta, Mapa, Tren } from './ilustraciones'
import './miranda.css'
import './miranda-b.css'
import './miranda-c.css'
import './miranda-d.css'
import { BannerPisado, Brillo } from './movimiento'
import { Noche, Pasos, Presentacion } from './secciones'
import { Cierre, Garantia, Pie, Planes, Preguntas, Ventaja } from './secciones2'
import { SelloGiro } from './sello'

function Barra() {
  return (
    <header className="m-barra">
      <p className="m-lugar">Ottawa, CA</p>
      <Link href="/" className="m-marca">
        {MARCA}
      </Link>
      <nav aria-label="Principal" className="m-nav">
        <a href="#como">Cómo funciona</a>
        <a href="#planes">Planes</a>
        <a href="#preguntas">Preguntas</a>
        <Link href="/ingresar">Ingresar</Link>
      </nav>
    </header>
  )
}

const PALABRAS = ['Tu', 'camino', 'a', 'Canadá']

/** Portada de periódico: el titular se compone palabra por palabra y los grabados se imprimen. */
function Portada() {
  return (
    <Brillo className="m-franja">
      <div className="m-lado m-lado-i">
        <div className="m-imprime" style={{ '--d': '0.9s' } as React.CSSProperties}>
          <div className="m-flota">
            <Maleta />
          </div>
        </div>
      </div>
      <div className="m-centro">
        <p className="m-sec m-entra" style={{ '--d': '0.1s' } as React.CSSProperties}>
          <Estrella className="m-estrella" /> De cero hasta aterrizar en Canadá
        </p>
        <h1 className="m-titular">
          <span className="m-sr">Tu camino a Canadá</span>
          {PALABRAS.map((p, i) => (
            <span
              key={p}
              aria-hidden
              className="m-pal"
              style={{ '--d': `${0.25 + i * 0.18}s` } as React.CSSProperties}
            >
              {p}
            </span>
          ))}
        </h1>
        <p className="m-sub m-entra" style={{ '--d': '1.1s' } as React.CSSProperties}>
          Con las reglas oficiales y sin inventos.
        </p>
        <p className="m-ctas m-entra" style={{ '--d': '1.3s' } as React.CSSProperties}>
          <Link href="/ingresar" className="m-boton" data-evento="clic_cta:miranda_hero">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="m-enlace">
            Calcula tu puntaje gratis
          </Link>
        </p>
      </div>
      <div className="m-lado m-lado-d">
        <div className="m-imprime" style={{ '--d': '1.1s' } as React.CSSProperties}>
          <div className="m-flota m-flota-2">
            <Mapa />
          </div>
        </div>
        <div className="m-imprime m-tren-w" style={{ '--d': '1.4s' } as React.CSSProperties}>
          <div className="m-flota">
            <Tren />
          </div>
        </div>
      </div>
      <SelloGiro
        id="m-g0"
        texto="RUTA CANADÁ · SIN INVENTOS · REGLAS OFICIALES · "
        className="m-sello-hero"
      />
    </Brillo>
  )
}

/** Cinta de teletipo: las rondas reales si hay, y el lema siempre. */
function Cinta({ datos }: { datos: DatosLanding }) {
  const items = [
    'Reglas oficiales',
    ...datos.rondas.map((r) => `${categoriaEnEspanol(r.categoria)} · corte ${r.corte}`),
    'Con su fuente y su fecha',
    'Información, no representación',
  ]
  const una = items.map((t) => (
    <span key={t} className="m-cinta-i">
      {t}
      <Estrella className="m-estrella" />
    </span>
  ))
  return (
    <div className="m-cinta mq" aria-hidden>
      <div className="mq-pista" style={{ '--mq-t': '38s' } as React.CSSProperties}>
        <span className="m-cinta-g">{una}</span>
        <span className="m-cinta-g">{una}</span>
      </div>
    </div>
  )
}

/** Miranda: periódico de antaño sobre cartulina cálida, con banners enormes y sello postal. */
export function LandingMiranda({ datos }: { datos: DatosLanding }) {
  return (
    <div
      className={`miranda ${bodoni.variable} ${playfair.variable} ${serif.variable} ${gotica.variable}`}
    >
      <Barra />
      <main>
        <Portada />
        <BannerPisado lineas={['Canadá', 'Ruta']} />
        <Cinta datos={datos} />
        <Presentacion datos={datos} />
        <Pasos />
        <Noche datos={datos} />
        <Ventaja />
        <BannerPisado lineas={['Sin', 'Inventos']} clase="m-banner-2" />
        <Planes />
        <Garantia />
        <Preguntas />
        <Cierre />
      </main>
      <Pie />
    </div>
  )
}
