'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Diagrama } from './diagrama'
import { Brillo, Fijar } from './movimiento'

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

/** Escena fija: el diagrama se queda quieto y se enciende según la vía que cruza el centro de la pantalla. */
export function Vias() {
  const [activa, setActiva] = useState(0)
  const caja = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = caja.current
    if (!el) return
    const o = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) setActiva(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const c of el.querySelectorAll('[data-i]')) o.observe(c)
    return () => o.disconnect()
  }, [])
  return (
    <div className="a-explora" ref={caja}>
      <div className="a-pega">
        <Fijar className="a-molecula">
          <p className="a-etiqueta-chica">Vía {String(activa + 1).padStart(2, '0')} de 03</p>
          <Diagrama activa={activa} />
          <p className="a-nota">Las diez provincias, conectadas por sus programas.</p>
        </Fijar>
      </div>
      <div className="a-vias">
        {VIAS.map((v, i) => (
          <Brillo key={v.t} como="article" className={`a-via${activa === i ? ' a-via-on' : ''}`}>
            <span data-i={i} className="a-via-marca" />
            <p className="a-via-n">{String(i + 1).padStart(2, '0')}</p>
            <div>
              <h3 className="a-h3">{v.t}</h3>
              <p>{v.d}</p>
            </div>
            <Link href="/ingresar" className="a-flecha" aria-label={`Explorar ${v.t}`}>
              ↗
            </Link>
          </Brillo>
        ))}
      </div>
    </div>
  )
}
