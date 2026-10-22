'use client'

import { type ReactNode, useEffect, useRef } from 'react'

/** Contenedor que expone la posición del puntero como --mx/--my para el brillo de sus hijos. */
export function Foco({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const mover = (e: PointerEvent) => {
      for (const h of el.querySelectorAll<HTMLElement>('[data-foco]')) {
        const r = h.getBoundingClientRect()
        h.style.setProperty('--mx', `${e.clientX - r.left}px`)
        h.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
    }
    el.addEventListener('pointermove', mover)
    return () => el.removeEventListener('pointermove', mover)
  }, [])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

const FASES = [
  { w: 'Tú', c: 'Empiezas con lo que tienes: tu historia, tu idioma, tu experiencia.' },
  { w: 'Eliges', c: 'Miras las puertas con las reglas oficiales y la fecha de cada una.' },
  { w: 'Avanzas', c: 'Un tablero de tareas y empleadores reales que ya contrataron afuera.' },
  { w: 'Aterrizas', c: 'Canadá deja de ser una idea y se vuelve una lista de pasos hechos.' },
]

/** Escena pegajosa: el scroll recorre cuatro palabras mientras una hoja de arce se traza sola. */
export function Escena() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const calcular = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / total))
      el.style.setProperty('--p', p.toFixed(3))
      el.dataset.fase = String(Math.min(3, Math.floor(p * 4)))
    }
    if (reducido) {
      el.style.setProperty('--p', '1')
      el.dataset.fase = '3'
      return
    }
    const alScroll = () => {
      if (!raf) raf = requestAnimationFrame(calcular)
    }
    calcular()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <section
      ref={ref}
      className="atl-escena"
      data-fase="0"
      aria-label="Tú, eliges, avanzas, aterrizas"
    >
      <div className="atl-escena-fijo">
        <svg className="atl-escena-hoja" viewBox="0 0 100 100" fill="none" aria-hidden>
          <path
            d="M50 4 58 22 68 16 65 38 84 32 78 48 92 52 76 66 80 76 58 72 58 94H42V72L20 76 24 66 8 52 22 48 16 32 35 38 32 16 42 22Z"
            pathLength="1"
            stroke="#1f58f2"
            strokeWidth=".35"
          />
        </svg>
        <ol className="atl-escena-pal">
          {FASES.map((f, i) => (
            <li key={f.w} className={i === 0 ? 'atl-on' : ''} data-i={i}>
              <span className="atl-mono atl-tenue">0{i + 1} / 04</span>
              <p className="atl-gigante">{f.w}</p>
              <p className="atl-escena-pie">{f.c}</p>
            </li>
          ))}
        </ol>
        <div className="atl-escena-barra" aria-hidden>
          <i />
        </div>
      </div>
    </section>
  )
}
