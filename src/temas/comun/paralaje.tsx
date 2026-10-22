'use client'

import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react'

/**
 * Mueve su contenido a otra velocidad que el scroll. `velocidad` 0.2 = sube 20 % más lento que la página;
 * negativo = al revés. Se apaga con «reducir movimiento».
 */
export function Paralaje({
  children,
  velocidad = 0.2,
  className,
  style,
}: {
  children: ReactNode
  velocidad?: number
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cuadro = 0
    const mover = () => {
      cuadro = 0
      const r = el.getBoundingClientRect()
      const centro = r.top + r.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${(-centro * velocidad).toFixed(1)}px, 0)`
    }
    const alScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(mover)
    }
    mover()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      if (cuadro) cancelAnimationFrame(cuadro)
    }
  }, [velocidad])
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
