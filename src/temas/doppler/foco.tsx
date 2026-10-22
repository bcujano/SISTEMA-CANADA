'use client'

import { type CSSProperties, type ReactNode, useRef } from 'react'

/**
 * Envoltorio que sigue al puntero: deja --mx y --my (en px) y --rx y --ry (de -1 a 1) para que el CSS
 * dibuje un brillo bajo el cursor o incline la pieza. Sin puntero fino o con «reducir movimiento» no hace nada.
 */
export function Foco({
  children,
  className = '',
  style,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const cuadro = useRef(0)
  const mover = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const { clientX, clientY } = e
    cancelAnimationFrame(cuadro.current)
    cuadro.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${clientX - r.left}px`)
      el.style.setProperty('--my', `${clientY - r.top}px`)
      el.style.setProperty('--rx', (((clientX - r.left) / r.width) * 2 - 1).toFixed(3))
      el.style.setProperty('--ry', (((clientY - r.top) / r.height) * 2 - 1).toFixed(3))
    })
  }
  const salir = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0')
    el.style.setProperty('--ry', '0')
  }
  return (
    <div
      ref={ref}
      className={`dp-foco ${className}`.trim()}
      style={style}
      onPointerMove={mover}
      onPointerLeave={salir}
    >
      {children}
    </div>
  )
}
