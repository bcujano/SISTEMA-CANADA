'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Losas } from './ilustracion'

/** Sección del héroe con una linterna: la rejilla naranja se ve solo cerca del cursor. */
export function Plano({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  return (
    <section
      id="inicio"
      ref={ref}
      className="seccion papel heroe"
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        ref.current?.style.setProperty('--mx', `${e.clientX - r.left}px`)
        ref.current?.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
    >
      <div className="linterna" aria-hidden />
      {children}
    </section>
  )
}

type Paso = { n: string; t: string; d: string }

/** Recorrido pegajoso: la figura queda fija y cambia de estado según el paso que se lee. */
export function RecorridoPasos({ pasos }: { pasos: Paso[] }) {
  const [activo, setActivo] = useState(0)
  const bloques = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) setActivo(Number((e.target as HTMLElement).dataset.k))
        }
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    for (const b of bloques.current) if (b) o.observe(b)
    return () => o.disconnect()
  }, [])
  return (
    <div className="recorrido">
      <div className="fijo tarjeta sombra figura">
        <Losas activo={activo} />
        <div className="progreso" aria-hidden>
          <span style={{ width: `${((activo + 1) / pasos.length) * 100}%` }} />
        </div>
      </div>
      <ol className="paso-lista">
        {pasos.map((p, k) => (
          <li
            key={p.n}
            data-k={k}
            ref={(el) => {
              bloques.current[k] = el
            }}
            className={`paso ${k === activo ? 'act' : ''}`}
          >
            <p className="cifra-n paso-n">{p.n}</p>
            <h3>{p.t}</h3>
            <p className="sec">{p.d}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
