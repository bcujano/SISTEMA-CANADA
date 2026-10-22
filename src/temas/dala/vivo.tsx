'use client'

import { useEffect } from 'react'

/** Movimiento global: brillo que sigue al cursor, avance de lectura y luz que sigue al mouse dentro de cada tarjeta. */
export function Vivo() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>('.dala')
    if (!raiz || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let pm = 0
    let ps = 0
    let mx = 0
    let my = 0
    const pintarMouse = () => {
      pm = 0
      raiz.style.setProperty('--mx', `${mx}px`)
      raiz.style.setProperty('--my', `${my}px`)
    }
    const alMouse = (e: PointerEvent) => {
      mx = e.clientX
      my = e.clientY
      if (!pm) pm = requestAnimationFrame(pintarMouse)
      const c = (e.target as HTMLElement).closest<HTMLElement>('[data-luz]')
      if (c) {
        const r = c.getBoundingClientRect()
        c.style.setProperty('--gx', `${e.clientX - r.left}px`)
        c.style.setProperty('--gy', `${e.clientY - r.top}px`)
      }
    }
    const pintarScroll = () => {
      ps = 0
      const total = document.documentElement.scrollHeight - window.innerHeight
      raiz.style.setProperty('--p', String(total > 0 ? Math.min(1, window.scrollY / total) : 0))
    }
    const alScroll = () => {
      if (!ps) ps = requestAnimationFrame(pintarScroll)
    }
    raiz.classList.add('da-js')
    pintarScroll()
    window.addEventListener('pointermove', alMouse, { passive: true })
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', alMouse)
      window.removeEventListener('scroll', alScroll)
      raiz.classList.remove('da-js')
    }
  }, [])
  return (
    <>
      <div className="da-cursor" aria-hidden="true" />
      <div className="da-avance" aria-hidden="true" />
    </>
  )
}
