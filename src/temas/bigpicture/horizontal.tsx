'use client'

import { type ReactNode, useEffect, useRef } from 'react'

/**
 * Escena pegajosa (fija por JS, porque el contenedor de la página rompe `position: sticky`): la página se queda quieta y el recorrido avanza de lado mientras haces scroll.
 * Con «reducir movimiento» se muestra como una tira normal que se puede deslizar.
 */
export function Horizontal({ children }: { children: ReactNode }) {
  const caja = useRef<HTMLDivElement>(null)
  const pista = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const c = caja.current
    const p = pista.current
    if (!c || !p || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cuadro = 0
    let ancho = 0
    const mide = () => {
      ancho = Math.max(0, p.scrollWidth - window.innerWidth)
      c.style.height = `${ancho + window.innerHeight}px`
    }
    const mueve = () => {
      cuadro = 0
      const r = c.getBoundingClientRect()
      const fijo = c.querySelector<HTMLElement>('.horiz-fijo')
      fijo?.setAttribute(
        'data-modo',
        r.top > 0 ? 'antes' : r.bottom <= window.innerHeight ? 'fin' : 'fijo',
      )
      const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
      p.style.transform = `translate3d(${(-prog * ancho).toFixed(1)}px, 0, 0)`
      c.style.setProperty('--avance', prog.toFixed(3))
    }
    const al = () => {
      if (!cuadro) cuadro = requestAnimationFrame(mueve)
    }
    mide()
    mueve()
    window.addEventListener('scroll', al, { passive: true })
    const alTamano = () => {
      mide()
      al()
    }
    window.addEventListener('resize', alTamano)
    return () => {
      window.removeEventListener('scroll', al)
      window.removeEventListener('resize', alTamano)
      if (cuadro) cancelAnimationFrame(cuadro)
    }
  }, [])
  return (
    <div className="horiz" ref={caja}>
      <div className="horiz-fijo">
        <div className="horiz-pista" ref={pista}>
          {children}
        </div>
        <div className="horiz-barra" aria-hidden>
          <i />
        </div>
      </div>
    </div>
  )
}
