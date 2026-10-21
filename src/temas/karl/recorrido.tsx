'use client'

import { useEffect } from 'react'
import { Avion } from './ilustraciones'

/**
 * El recorrido con scroll: los elementos «saltan» al entrar en pantalla, las nubes se desplazan con el
 * avance y un avión de papel baja por el costado marcando cuánto llevas de viaje. Si la persona pidió
 * menos movimiento, nada de esto se activa y todo se ve quieto y completo.
 */
export function Recorrido() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>('.karl')
    if (!raiz || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    raiz.classList.add('js')

    const o = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add('dentro')
            o.unobserve(e.target)
          }
        }
      },
      { threshold: 0.2 },
    )
    for (const el of raiz.querySelectorAll('[data-pop]')) o.observe(el)

    let pendiente = false
    const medir = () => {
      pendiente = false
      const total = document.documentElement.scrollHeight - window.innerHeight
      const p = total > 0 ? Math.min(Math.max(window.scrollY / total, 0), 1) : 0
      raiz.style.setProperty('--p', p.toFixed(4))
      raiz.style.setProperty('--y', String(Math.round(window.scrollY)))
    }
    const alScroll = () => {
      if (!pendiente) {
        pendiente = true
        requestAnimationFrame(medir)
      }
    }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      o.disconnect()
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      raiz.classList.remove('js')
    }
  }, [])

  return (
    <div className="ruta-viaje" aria-hidden>
      <span className="ruta-linea" />
      <Avion className="avion" />
    </div>
  )
}
