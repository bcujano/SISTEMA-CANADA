'use client'

import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react'

const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Escena pegajosa: el contenedor mide varias pantallas y su hijo `.ath-fijo` se queda fijo.
 * Escribe el avance (0 a 1) en `--p`, el paso activo en `data-i` y, si hay un `.ath-pista`,
 * cuánto debe desplazarse en horizontal (`--dx`).
 */
export function Escena({
  children,
  className = '',
  id,
  pasos = 1,
  style,
}: {
  children: ReactNode
  className?: string
  id?: string
  pasos?: number
  style?: CSSProperties
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || quieto()) return
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const r = el.getBoundingClientRect()
      const largo = r.height - window.innerHeight
      const p = Math.max(0, Math.min(1, largo > 0 ? -r.top / largo : 0))
      el.style.setProperty('--p', p.toFixed(4))
      el.dataset.fase = r.top > 0 ? 'antes' : r.bottom < window.innerHeight ? 'despues' : 'fijo'
      el.dataset.i = String(Math.min(pasos - 1, Math.floor(p * pasos)))
      const pista = el.querySelector<HTMLElement>('.ath-pista')
      if (pista) {
        const dx = Math.max(0, pista.scrollWidth - window.innerWidth)
        el.style.setProperty('--dx', `${(-dx * p).toFixed(1)}px`)
      }
    }
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    el.classList.add('ath-vivo')
    medir()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    return () => {
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
      if (cuadro) cancelAnimationFrame(cuadro)
      el.classList.remove('ath-vivo')
    }
  }, [pasos])
  return (
    <section ref={ref} id={id} className={`ath-escena ${className}`} data-i="0" style={style}>
      {children}
    </section>
  )
}

/**
 * Cursor con brillo: una luz suave sigue al mouse por toda la página y los elementos
 * `.ath-glow` reciben su posición local (`--mx`, `--my`) para iluminarse por dentro.
 */
export function Brillo() {
  const luz = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = luz.current
    if (!el || quieto() || !window.matchMedia('(hover: hover)').matches) return
    let x = 0
    let y = 0
    let cuadro = 0
    const pintar = () => {
      cuadro = 0
      el.style.transform = `translate3d(${x - 160}px, ${y - 160}px, 0)`
    }
    const mover = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      el.style.opacity = '1'
      if (!cuadro) cuadro = requestAnimationFrame(pintar)
      const g = (e.target as HTMLElement).closest<HTMLElement>('.ath-glow')
      if (g) {
        const r = g.getBoundingClientRect()
        g.style.setProperty('--mx', `${e.clientX - r.left}px`)
        g.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
    }
    const salir = () => {
      el.style.opacity = '0'
    }
    window.addEventListener('pointermove', mover, { passive: true })
    document.addEventListener('pointerleave', salir)
    return () => {
      window.removeEventListener('pointermove', mover)
      document.removeEventListener('pointerleave', salir)
      if (cuadro) cancelAnimationFrame(cuadro)
    }
  }, [])
  return <div ref={luz} className="ath-luz" aria-hidden />
}
