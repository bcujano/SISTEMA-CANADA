'use client'

import { type CSSProperties, type ElementType, type ReactNode, useEffect, useRef } from 'react'
import './comun.css'

type Props = {
  children: ReactNode
  /** Etiqueta HTML; por defecto div. */
  como?: ElementType
  /** Desde dónde entra. */
  desde?: 'abajo' | 'izq' | 'der' | 'zoom'
  /** Retraso en segundos, para escalonar varios. */
  retraso?: number
  className?: string
  style?: CSSProperties
}

/** Hace que el contenido aparezca con movimiento la primera vez que entra en pantalla. */
export function Revelar({
  children,
  como: Tag = 'div',
  desde = 'abajo',
  retraso = 0,
  className = '',
  style,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const o = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          el.classList.add('rv-ya')
          o.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    )
    o.observe(el)
    return () => o.disconnect()
  }, [])
  const extra = desde === 'abajo' ? '' : ` rv-${desde}`
  return (
    <Tag
      ref={ref}
      className={`rv${extra} ${className}`.trim()}
      style={{ '--rv-d': `${retraso}s`, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
