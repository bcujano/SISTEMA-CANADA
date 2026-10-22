'use client'

import { useEffect, useRef } from 'react'

type Punto = { x: number; y: number; z: number; rosa: boolean; blanco: boolean }

const TOTAL = 900

/** Puntos repartidos con la espiral de Fibonacci sobre una esfera de radio 1. */
function crearPuntos(): Punto[] {
  const oro = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: TOTAL }, (_, i) => {
    const y = 1 - (i / (TOTAL - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const a = oro * i
    return {
      x: Math.cos(a) * r,
      y,
      z: Math.sin(a) * r,
      rosa: i % 7 === 0,
      blanco: i % 5 === 0,
    }
  })
}

/**
 * Esfera 3D de partículas que gira despacio detrás del héroe: proyección en perspectiva simple sobre
 * un canvas. Si la persona pidió menos movimiento se dibuja una sola vez y queda quieta.
 */
export function Esfera() {
  const lienzo = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = lienzo.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx) return
    const puntos = crearPuntos()
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ancho = 0
    let alto = 0
    let giro = 0.6
    let raf = 0
    let visible = true

    const medir = () => {
      const caja = c.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      ancho = caja.width
      alto = caja.height
      c.width = Math.round(ancho * dpr)
      c.height = Math.round(alto * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const dibujar = () => {
      ctx.clearRect(0, 0, ancho, alto)
      const radio = Math.min(ancho * 0.46, alto * 0.62)
      const cx = ancho / 2
      const cy = alto / 2
      const cosY = Math.cos(giro)
      const senY = Math.sin(giro)
      const inc = 0.38
      const cosX = Math.cos(inc)
      const senX = Math.sin(inc)
      for (const p of puntos) {
        const x1 = p.x * cosY + p.z * senY
        const z1 = -p.x * senY + p.z * cosY
        const y2 = p.y * cosX - z1 * senX
        const z2 = p.y * senX + z1 * cosX
        const f = 2.6 / (2.6 - z2)
        const px = cx + x1 * radio * f
        const py = cy + y2 * radio * f
        const prof = (z2 + 1) / 2
        const r = (0.6 + prof * 1.7) * f
        ctx.globalAlpha = 0.18 + prof * 0.82
        ctx.beginPath()
        ctx.arc(px, py, r, 0, Math.PI * 2)
        ctx.fillStyle = p.blanco ? '#ffffff' : '#7ff4ee'
        ctx.fill()
        if (p.rosa) {
          ctx.lineWidth = 0.9
          ctx.strokeStyle = '#fad1ff'
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
    }

    const cuadro = () => {
      if (visible) {
        giro += 0.0016
        dibujar()
      }
      raf = requestAnimationFrame(cuadro)
    }

    medir()
    dibujar()
    const obs = new ResizeObserver(() => {
      medir()
      dibujar()
    })
    obs.observe(c)
    const vis = new IntersectionObserver(([e]) => {
      visible = e?.isIntersecting ?? true
    })
    vis.observe(c)
    if (!quieto) raf = requestAnimationFrame(cuadro)
    return () => {
      cancelAnimationFrame(raf)
      obs.disconnect()
      vis.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={lienzo}
      className="a-esfera"
      role="img"
      aria-label="Esfera decorativa de partículas"
    />
  )
}
