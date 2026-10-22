'use client'

import { type ReactNode, useEffect, useRef } from 'react'

const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Envuelve el héroe: sigue el mouse (--mx, --my de -1 a 1), el scroll (--sy) y un brillo de cursor (--gx, --gy). */
export function Movimiento({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || quieto()) return
    let cuadro = 0
    const scroll = () => {
      cuadro = 0
      el.style.setProperty('--sy', String(Math.min(window.scrollY, 900)))
    }
    const alScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(scroll)
    }
    const alMouse = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.setProperty('--mx', (x * 2 - 1).toFixed(3))
      el.style.setProperty('--my', (y * 2 - 1).toFixed(3))
      el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
    }
    scroll()
    window.addEventListener('scroll', alScroll, { passive: true })
    el.addEventListener('pointermove', alMouse)
    return () => {
      window.removeEventListener('scroll', alScroll)
      el.removeEventListener('pointermove', alMouse)
      if (cuadro) cancelAnimationFrame(cuadro)
    }
  }, [])
  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  )
}

/**
 * Escena pegajosa: la sección es alta, el contenido queda fijo y el avance del scroll (--p de 0 a 1)
 * decide qué paso está activo (data-paso). Sin movimiento, todo queda a la vista y quieto.
 */
export function Pegajosa({
  children,
  pasos,
  className,
}: {
  children: ReactNode
  pasos: number
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || quieto()) return
    el.dataset.js = '1'
    // El sitio pone overflow oculto en html y body, y eso rompe `position: sticky`: se libera mientras la escena existe.
    const antes = [document.documentElement.style.overflow, document.body.style.overflow]
    document.documentElement.style.overflow = 'visible'
    document.body.style.overflow = 'visible'
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 0.9999) : 0
      el.style.setProperty('--p', p.toFixed(4))
      el.dataset.paso = String(Math.floor(p * pasos))
    }
    const alScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      if (cuadro) cancelAnimationFrame(cuadro)
      delete el.dataset.js
      document.documentElement.style.overflow = antes[0] ?? ''
      document.body.style.overflow = antes[1] ?? ''
    }
  }, [pasos])
  return (
    <section ref={ref} className={className} data-paso="0">
      {children}
    </section>
  )
}
