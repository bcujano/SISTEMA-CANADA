'use client'

import { useEffect } from 'react'

/**
 * Movimiento de Caldera: progreso de la escena pegajosa, barra de avance, brillo que sigue al mouse
 * en las tarjetas y paralaje suave del héroe. Con «reducir movimiento» no activa nada.
 */
export function Movimiento() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>('.caldera')
    if (!raiz || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    raiz.classList.add('c-js')
    const escena = raiz.querySelector<HTMLElement>('.c-scena')
    let pendiente = false
    const medir = () => {
      pendiente = false
      const total = document.documentElement.scrollHeight - window.innerHeight
      raiz.style.setProperty('--sp', (total > 0 ? window.scrollY / total : 0).toFixed(4))
      if (escena) {
        const r = escena.getBoundingClientRect()
        const p = -r.top / Math.max(1, r.height - window.innerHeight)
        escena.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4))
      }
    }
    const alScroll = () => {
      if (!pendiente) {
        pendiente = true
        requestAnimationFrame(medir)
      }
    }
    const alMouse = (e: PointerEvent) => {
      const heroe = raiz.querySelector<HTMLElement>('.c-heroe')
      if (heroe) {
        heroe.style.setProperty('--px', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3))
        heroe.style.setProperty('--py', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3))
      }
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('.c-glow')
      if (t) {
        const r = t.getBoundingClientRect()
        t.style.setProperty('--gx', `${e.clientX - r.left}px`)
        t.style.setProperty('--gy', `${e.clientY - r.top}px`)
      }
    }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    window.addEventListener('pointermove', alMouse, { passive: true })
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      window.removeEventListener('pointermove', alMouse)
      raiz.classList.remove('c-js')
    }
  }, [])
  return <div className="c-progreso" aria-hidden />
}
