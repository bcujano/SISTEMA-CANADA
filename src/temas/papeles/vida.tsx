'use client'

import { useEffect } from 'react'

/**
 * Pone en la raíz las variables que mueven el diseño: --mx y --my (mouse de -1 a 1), --cx y --cy
 * (mouse en píxeles, para el brillo del cursor) y --sy (scroll). Sin «reducir movimiento» no hace nada.
 */
export function Vida() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>('.papeles')
    if (!raiz || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let mx = 0
    let my = 0
    let cx = 0
    let cy = 0
    let cuadro = 0
    const pintar = () => {
      cuadro = 0
      raiz.style.setProperty('--mx', mx.toFixed(3))
      raiz.style.setProperty('--my', my.toFixed(3))
      raiz.style.setProperty('--cx', `${cx}px`)
      raiz.style.setProperty('--cy', `${cy}px`)
      raiz.style.setProperty('--sy', String(Math.round(window.scrollY)))
    }
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(pintar)
    }
    const alMouse = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      mx = (e.clientX / window.innerWidth) * 2 - 1
      my = (e.clientY / window.innerHeight) * 2 - 1
      cx = e.clientX
      cy = e.clientY
      raiz.classList.add('pa-mouse')
      pedir()
    }
    raiz.classList.add('pa-vivo')
    pintar()
    window.addEventListener('pointermove', alMouse, { passive: true })
    window.addEventListener('scroll', pedir, { passive: true })
    return () => {
      window.removeEventListener('pointermove', alMouse)
      window.removeEventListener('scroll', pedir)
      if (cuadro) cancelAnimationFrame(cuadro)
      raiz.classList.remove('pa-vivo', 'pa-mouse')
    }
  }, [])
  return null
}
