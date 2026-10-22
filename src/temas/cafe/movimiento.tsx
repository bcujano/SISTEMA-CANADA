'use client'

import { useEffect } from 'react'

/**
 * Movimiento de toda la página: el mouse mueve las tarjetas del héroe por capas, las tarjetas brillan
 * donde pasa el cursor, el tramo pegajoso avanza con el scroll y el fondo del cuerpo cambia de
 * color según la sección. Con «reducir movimiento» no hace nada y todo queda quieto y visible.
 */
export function Movimiento() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>('.cafe')
    if (!raiz || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    raiz.classList.add('js')

    const hero = raiz.querySelector<HTMLElement>('.cf-hero')
    const alMouse = (e: PointerEvent) => {
      const r = hero?.getBoundingClientRect()
      if (r && r.bottom > 0) {
        hero?.style.setProperty('--mx', String((e.clientX / window.innerWidth - 0.5).toFixed(3)))
        hero?.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5).toFixed(3)))
      }
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-brillo]')
      if (t) {
        const b = t.getBoundingClientRect()
        t.style.setProperty('--bx', `${e.clientX - b.left}px`)
        t.style.setProperty('--by', `${e.clientY - b.top}px`)
      }
    }
    window.addEventListener('pointermove', alMouse, { passive: true })

    const tramo = raiz.querySelector<HTMLElement>('.cf-tramo')
    const pega = tramo?.querySelector<HTMLElement>('.cf-pega')
    let pend = false
    const medir = () => {
      pend = false
      if (!tramo) return
      const r = tramo.getBoundingClientRect()
      const largo = r.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / largo))
      // El contenedor global recorta el desborde y rompe `sticky`: se fija a mano.
      if (pega) pega.style.transform = `translate3d(0, ${(p * largo).toFixed(1)}px, 0)`
      tramo.style.setProperty('--p', p.toFixed(4))
      raiz.style.setProperty('--sy', String(Math.round(window.scrollY)))
    }
    const alScroll = () => {
      if (!pend) {
        pend = true
        requestAnimationFrame(medir)
      }
    }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)

    const o = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) {
            e.target.classList.add('cf-dentro')
          }
        }
      },
      { threshold: 0.3 },
    )
    for (const el of raiz.querySelectorAll('[data-entra]')) o.observe(el)

    return () => {
      window.removeEventListener('pointermove', alMouse)
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      o.disconnect()
      raiz.classList.remove('js')
    }
  }, [])
  return null
}
