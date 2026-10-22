'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Hoja3D } from './hoja'

export type Paso = { n: string; t: string; d: string }

/**
 * Escena pegajosa: la hoja queda fija a pantalla completa y gira con el avance del scroll mientras el texto
 * cambia a los lados. Sin movimiento (o sin JS) los tres pasos se leen apilados y quietos.
 */
export function Escena({ pasos, children }: { pasos: Paso[]; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const [activo, setActivo] = useState(0)
  const [vivo, setVivo] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setVivo(true)
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0
      el.style.setProperty('--p', p.toFixed(4))
      el.dataset.fase = r.top > 0 ? 'ini' : r.bottom < window.innerHeight ? 'fin' : 'fija'
      setActivo(Math.min(pasos.length - 1, Math.floor(p * pasos.length)))
    }
    const alScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      if (cuadro) cancelAnimationFrame(cuadro)
    }
  }, [pasos.length])

  return (
    <section
      ref={ref}
      className={`oz-escena${vivo ? ' vivo' : ''}`}
      id="features"
      aria-label="Cómo funciona"
    >
      <div className="oz-escena-marco">
        <div className="oz-escena-centro" aria-hidden>
          {/* biome-ignore lint/a11y/noSvgWithoutTitle: decorativo */}
          <svg className="oz-orbita" aria-hidden="true" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="96" fill="none" stroke="#6c5f51" strokeDasharray="2 5" />
            <circle cx="100" cy="100" r="72" fill="none" stroke="#40372e" />
            <circle cx="100" cy="4" r="3" fill="#dc5000" />
          </svg>
          <div className="oz-escena-hoja">
            <Hoja3D id="oz-esc" />
          </div>
        </div>
        {pasos.map((p, i) => (
          <article
            key={p.n}
            className={`oz-paso oz-paso-${i % 2 ? 'der' : 'izq'}${i === activo ? ' on' : ''}`}
          >
            <p className="oz-etq">
              Paso {p.n} / {String(pasos.length).padStart(2, '0')}
            </p>
            <h2 className="oz-h2">{p.t}</h2>
            <p className="oz-cuerpo">{p.d}</p>
          </article>
        ))}
        <ol className="oz-puntitos" aria-hidden>
          {pasos.map((p, i) => (
            <li key={p.n} className={i === activo ? 'on' : undefined} />
          ))}
        </ol>
        {children}
      </div>
    </section>
  )
}
