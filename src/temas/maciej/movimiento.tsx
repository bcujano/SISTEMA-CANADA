'use client'

import { type ReactNode, useEffect, useRef } from 'react'

const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Comportamientos globales de la página: foco de luz que sigue al mouse dentro de las tarjetas,
 * cursor con brillo, barra de avance, y el progreso de las escenas pegajosas (variable --p).
 */
export function Movimiento() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>('.maciej')
    if (!raiz) return
    const cursor = raiz.querySelector<HTMLElement>('.mm-cursor')
    const alMover = (e: PointerEvent) => {
      const t = e.target as Element
      const tarjeta = t.closest<HTMLElement>('.mm-spot')
      if (tarjeta) {
        const r = tarjeta.getBoundingClientRect()
        tarjeta.style.setProperty('--sx', `${e.clientX - r.left}px`)
        tarjeta.style.setProperty('--sy', `${e.clientY - r.top}px`)
      }
      if (cursor && e.pointerType === 'mouse') {
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
        cursor.classList.add('mm-cursor-on')
        cursor.classList.toggle('mm-cursor-b', !!t.closest('a, button, summary'))
      }
    }
    const alSalir = () => cursor?.classList.remove('mm-cursor-on')
    raiz.addEventListener('pointermove', alMover, { passive: true })
    raiz.addEventListener('pointerleave', alSalir)
    if (reducido()) {
      return () => {
        raiz.removeEventListener('pointermove', alMover)
        raiz.removeEventListener('pointerleave', alSalir)
      }
    }
    const escenas = [...raiz.querySelectorAll<HTMLElement>('[data-escena]')]
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      for (const s of escenas) {
        const r = s.getBoundingClientRect()
        const total = r.height - window.innerHeight
        const p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 0
        s.style.setProperty('--p', p.toFixed(4))
      }
      const alto = document.documentElement.scrollHeight - window.innerHeight
      raiz.style.setProperty('--pg', (alto > 0 ? window.scrollY / alto : 0).toFixed(4))
    }
    const alScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      raiz.removeEventListener('pointermove', alMover)
      raiz.removeEventListener('pointerleave', alSalir)
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      if (cuadro) cancelAnimationFrame(cuadro)
    }
  }, [])
  return null
}

/** Inclina su contenido hacia el mouse, como una tarjeta que se deja sostener. */
export function Inclinar({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      className={`mm-inclina ${className}`}
      onPointerMove={(e) => {
        const el = ref.current
        if (!el || e.pointerType !== 'mouse' || reducido()) return
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`)
        el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`)
      }}
      onPointerLeave={() => {
        ref.current?.style.setProperty('--ry', '0deg')
        ref.current?.style.setProperty('--rx', '0deg')
      }}
    >
      {children}
    </div>
  )
}
