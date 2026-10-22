'use client'

import type { CSSProperties, ElementType, ReactNode } from 'react'

/** Contenedor con un brillo que sigue al mouse dentro de la tarjeta. */
export function Foco({
  children,
  como: Tag = 'div',
  className = '',
  style,
}: {
  children: ReactNode
  como?: ElementType
  className?: string
  style?: CSSProperties
}) {
  return (
    <Tag
      className={`foco ${className}`.trim()}
      style={style}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
    >
      {children}
    </Tag>
  )
}
