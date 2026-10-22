'use client'

import { useEffect, useRef } from 'react'

/**
 * Nube de puntos que flotan despacio, en el color de acción del tema. Si la persona pidió menos movimiento
 * se dibuja una sola vez y queda quieta.
 */
export function Particulas() {
  const lienzo = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = lienzo.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx) return
    const color = getComputedStyle(c).getPropertyValue('--acento').trim() || '#888888'
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ancho = 0
    let alto = 0
    let pts: { x: number; y: number; vx: number; vy: number; r: number }[] = []
    let raf = 0

    const medir = () => {
      const caja = c.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      ancho = caja.width
      alto = caja.height
      c.width = Math.round(ancho * dpr)
      c.height = Math.round(alto * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(140, Math.round((ancho * alto) / 9000))
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 0.8 + Math.random() * 1.8,
      }))
    }
    const dibujar = () => {
      ctx.clearRect(0, 0, ancho, alto)
      ctx.fillStyle = color
      for (const p of pts) {
        if (!quieto) {
          p.x = (p.x + p.vx + ancho) % ancho
          p.y = (p.y + p.vy + alto) % alto
        }
        // Más densos hacia abajo, como una ola.
        ctx.globalAlpha = 0.25 + 0.6 * (p.y / alto)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!quieto) raf = requestAnimationFrame(dibujar)
    }
    medir()
    dibujar()
    window.addEventListener('resize', medir)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', medir)
    }
  }, [])

  return <canvas ref={lienzo} className="motivo" aria-hidden />
}
