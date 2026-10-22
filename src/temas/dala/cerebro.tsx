'use client'

import { useEffect, useRef } from 'react'

/** Silueta de hoja de arce (viewBox 0 0 100 100). */
const HOJA =
  'M50 3 L57 21 L67 14 L64 37 L84 28 L78 45 L97 47 L80 62 L86 71 L56 66 L56 94 L44 94 L44 66 L14 71 L20 62 L3 47 L22 45 L16 28 L36 37 L33 14 L43 21 Z'
const COLORES: string[] = ['#8052ff', '#ffb829', '#15846e', '#e0409a', '#3d7bff']
const OBJETIVO = 2400

type Tri = { x: number; y: number; r: number; t: number; fase: number; v: number; c: number }

/** Reparte puntos dentro de la silueta (hoja + dos hemisferios de cerebro) con una cuadrícula con desvío. */
function muestrear(): Tri[] {
  const N = 220
  const m = document.createElement('canvas')
  m.width = N
  m.height = N
  const g = m.getContext('2d')
  if (!g) return []
  g.fillStyle = '#fff'
  g.save()
  g.translate(N * 0.04, N * 0.1)
  g.scale((N * 0.92) / 100, (N * 0.86) / 100)
  g.fill(new Path2D(HOJA))
  g.restore()
  const LOBULOS: [number, number, number, number][] = [
    [0.36, 0.3, 0.2, 0.17],
    [0.64, 0.3, 0.2, 0.17],
    [0.5, 0.2, 0.14, 0.1],
  ]
  for (const [cx, cy, rx, ry] of LOBULOS) {
    g.beginPath()
    g.ellipse(N * cx, N * cy, N * rx, N * ry, 0, 0, Math.PI * 2)
    g.fill()
  }
  const px = g.getImageData(0, 0, N, N).data
  const dentro = (x: number, y: number) =>
    (px[(Math.floor(y) * N + Math.floor(x)) * 4 + 3] ?? 0) > 128
  let area = 0
  for (let i = 3; i < px.length; i += 4) if ((px[i] ?? 0) > 128) area++
  const paso = Math.sqrt(area / OBJETIVO)
  const res: Tri[] = []
  for (let y = paso / 2; y < N; y += paso) {
    for (let x = paso / 2; x < N; x += paso) {
      const jx = x + (Math.random() - 0.5) * paso
      const jy = y + (Math.random() - 0.5) * paso
      if (jx < 0 || jy < 0 || jx >= N || jy >= N || !dentro(jx, jy)) continue
      res.push({
        x: jx / N,
        y: jy / N,
        r: Math.random() * Math.PI * 2,
        t: 0.7 + Math.random() * 0.9,
        fase: Math.random() * Math.PI * 2,
        v: (Math.random() - 0.5) * 0.4,
        c: Math.floor(Math.random() * COLORES.length),
      })
    }
  }
  return res
}

/** Campo de miles de triángulos de contorno que «respiran» formando la silueta de una hoja-cerebro. */
export function Cerebro() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const tris = muestrear()
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lado = 0
    let tam = 1
    let visible = true
    let raf = 0
    const medir = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      lado = cv.clientWidth
      cv.width = lado * dpr
      cv.height = lado * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      tam = lado / 540
    }
    const pintar = (ms: number) => {
      const t = quieto ? 0 : ms / 1000
      ctx.clearRect(0, 0, lado, lado)
      ctx.lineWidth = lado < 360 ? 1 : 1.4
      ctx.lineJoin = 'round'
      for (let c = 0; c < COLORES.length; c++) {
        ctx.strokeStyle = COLORES[c] ?? '#fff'
        ctx.beginPath()
        for (const q of tris) {
          if (q.c !== c) continue
          const resp = Math.sin(t * 0.9 + q.fase)
          const dx = q.x - 0.5
          const dy = q.y - 0.5
          const x = (q.x + dx * resp * 0.025) * lado
          const y = (q.y + dy * resp * 0.025 + Math.cos(t * 0.6 + q.fase) * 0.003) * lado
          const s = (3.4 + resp * 0.9) * q.t * tam + 1
          const a = q.r + t * q.v
          for (let k = 0; k < 3; k++) {
            const ang = a + (k * Math.PI * 2) / 3
            const vx = x + Math.cos(ang) * s
            const vy = y + Math.sin(ang) * s
            if (k === 0) ctx.moveTo(vx, vy)
            else ctx.lineTo(vx, vy)
          }
          ctx.closePath()
        }
        ctx.stroke()
      }
    }
    const bucle = (ms: number) => {
      if (visible) pintar(ms)
      raf = requestAnimationFrame(bucle)
    }
    medir()
    pintar(0)
    const ro = new ResizeObserver(() => {
      medir()
      pintar(performance.now())
    })
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => {
      visible = e?.isIntersecting ?? true
    })
    io.observe(cv)
    if (!quieto) raf = requestAnimationFrame(bucle)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [])
  return (
    <canvas
      ref={ref}
      className="da-cerebro"
      role="img"
      aria-label="Hoja de arce formada por miles de triángulos que respiran"
    />
  )
}
