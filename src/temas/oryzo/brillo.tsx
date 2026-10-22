'use client'

import { useEffect } from 'react'

/** Cursor con brillo cálido sobre el lienzo y tarjetas `.oz-tilt` que se inclinan hacia el mouse. */
export function Brillo() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>('.oryzo')
    if (!raiz || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    raiz.classList.add('con-brillo')
    const mover = (e: PointerEvent) => {
      raiz.style.setProperty('--mx', `${e.clientX}px`)
      raiz.style.setProperty('--my', `${e.clientY}px`)
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('.oz-tilt')
      for (const x of raiz.querySelectorAll<HTMLElement>('.oz-tilt')) {
        if (x !== t) x.style.transform = ''
      }
      if (t) {
        const r = t.getBoundingClientRect()
        const dx = (e.clientX - r.left) / r.width - 0.5
        const dy = (e.clientY - r.top) / r.height - 0.5
        t.style.transform = `perspective(800px) rotateX(${(-dy * 8).toFixed(2)}deg) rotateY(${(dx * 10).toFixed(2)}deg) translateY(-4px)`
      }
    }
    window.addEventListener('pointermove', mover, { passive: true })
    return () => {
      window.removeEventListener('pointermove', mover)
      raiz.classList.remove('con-brillo')
    }
  }, [])
  return <div className="oz-brillo" aria-hidden />
}
