'use client'

import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react'

const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Pone en `--p` (0 a 1) cuánto avanzó el scroll por esta zona. `pegajoso`: de que su parte de arriba toca
 * el borde hasta que termina el recorrido fijo. `cruce`: desde que asoma abajo hasta que sale arriba.
 * Sin JS o con «reducir movimiento» queda en 1: todo visible y quieto.
 */
export function Progreso({
  children,
  className = '',
  modo = 'cruce',
  style,
}: {
  children: ReactNode
  className?: string
  modo?: 'cruce' | 'pegajoso'
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || quieto()) return
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const bruto =
        modo === 'pegajoso' ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height)
      el.style.setProperty('--p', Math.min(1, Math.max(0, bruto)).toFixed(4))
      el.style.setProperty(
        '--y',
        `${Math.min(Math.max(0, -r.top), Math.max(0, r.height - vh)).toFixed(1)}px`,
      )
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
    }
  }, [modo])
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}

/** Un resplandor que sigue al puntero dentro de este bloque (variables `--mx` y `--my`). */
export function Brillo({
  children,
  className = '',
  como = 'div',
}: {
  children: ReactNode
  className?: string
  como?: 'div' | 'article' | 'header'
}) {
  const Tag = como
  return (
    <Tag
      className={className}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
    >
      {children}
    </Tag>
  )
}

/**
 * Mantiene su contenido fijo mientras se recorre la columna donde vive. Se hace con transform y no con
 * `position: sticky` porque el contenedor de la página recorta el desborde y el sticky no se activa.
 */
export function Fijar({
  children,
  arriba = 0.14,
  className = '',
}: {
  children: ReactNode
  arriba?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    const padre = el?.parentElement
    if (!el || !padre || quieto()) return
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const tope = arriba * window.innerHeight
      const libre = Math.max(0, padre.getBoundingClientRect().height - el.offsetHeight)
      const y = Math.min(Math.max(0, tope - padre.getBoundingClientRect().top), libre)
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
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
    }
  }, [arriba])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
