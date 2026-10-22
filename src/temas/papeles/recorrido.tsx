'use client'

import { type ReactNode, useEffect, useRef } from 'react'

/** Alto de la barra fija de arriba. */
const BARRA = 62

/**
 * Escena pegajosa (con «fixed», porque el body de la app corta el sticky): la página se detiene y el carril de pasos viaja de lado con el scroll (variable --h
 * de 0 a 1). El avión de papel recorre la línea inferior al mismo ritmo. Sin movimiento, es una pila normal.
 */
export function Recorrido({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('pa-pegajoso')
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const r = el.getBoundingClientRect()
      const total = r.height - (window.innerHeight - BARRA)
      const h = total > 0 ? Math.min(1, Math.max(0, (BARRA - r.top) / total)) : 0
      el.style.setProperty('--h', h.toFixed(4))
      el.classList.toggle('pa-f-dentro', h > 0 && h < 1)
      el.classList.toggle('pa-f-fin', h >= 1)
    }
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    return () => {
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
      if (cuadro) cancelAnimationFrame(cuadro)
      el.classList.remove('pa-pegajoso')
    }
  }, [])
  return (
    <div ref={ref} className="pa-reco">
      {children}
    </div>
  )
}
