import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Paralaje } from '../comun/paralaje'
import type { DatosLanding } from '../tipos'
import { Foco } from './foco'
import { Arce, Montanas } from './ilustraciones'
import { PanelProducto } from './panel'
import './panel.css'

const PALABRAS = ['Tu', 'camino', 'a', 'Canadá,', 'con', 'las', 'reglas', 'oficiales', 'y']
const GRAD = ['sin', 'inventos.']

/** Portada: titular que se arma palabra por palabra, brillo bajo el cursor y tablero inclinable. */
export function Hero({ datos }: { datos: DatosLanding }) {
  const palabra = (p: string, i: number, extra = '') => (
    <span key={p} className={`dp-pal ${extra}`.trim()} style={{ '--i': i } as CSSProperties}>
      <span>{p}</span>
    </span>
  )
  return (
    <Foco className="dp-hero">
      <div className="dp-aurora" aria-hidden>
        <i />
        <i />
        <i />
      </div>
      <div className="dp-cursor" aria-hidden />
      <Paralaje velocidad={-0.12} className="dp-hero-hojas">
        <Arce className="dp-hoja h1" />
        <Arce className="dp-hoja h2" />
        <Arce className="dp-hoja h3" />
      </Paralaje>
      <div className="dp-hero-txt" id="inicio">
        <p className="dp-etq dp-entra" style={{ '--i': 0 } as CSSProperties}>
          <span className="dp-punto" /> De cero hasta aterrizar en Canadá
        </p>
        <h1>
          {PALABRAS.map((p, i) => palabra(p, i + 1))}
          {GRAD.map((p, i) => palabra(p, i + PALABRAS.length + 1, 'dp-grad'))}
        </h1>
        <p className="dp-sub dp-entra" style={{ '--i': 12 } as CSSProperties}>
          Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil y qué hacer
          primero. Todo con fuentes oficiales y su fecha.
        </p>
        <div className="dp-acc dp-entra" style={{ '--i': 14 } as CSSProperties}>
          <Link href="/ingresar" className="dp-verde" data-evento="clic_cta:doppler_hero">
            Crear mi cuenta →
          </Link>
          <Link href="/puntaje" className="dp-ghost dp-borde">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </div>
      <div className="dp-escena">
        <Paralaje velocidad={0.1} className="dp-montes">
          <Montanas />
        </Paralaje>
        <div className="dp-inclina dp-entra" style={{ '--i': 16 } as CSSProperties}>
          <PanelProducto datos={datos} />
        </div>
      </div>
    </Foco>
  )
}
