'use client'

import { useEffect, useRef } from 'react'

/** Silueta de hoja de arce (viewBox 0 0 100 100). */
const HOJA =
  'M50 2 L57 15 L63 11 L64 30 L76 22 L74 38 L92 34 L86 50 L99 53 L80 67 L84 76 L56 71 L54 96 L46 96 L44 71 L16 76 L20 67 L1 53 L14 50 L8 34 L26 38 L24 22 L36 30 L37 11 L43 15 Z'
const COLORES: string[] = ['#8052ff', '#ffb829', '#15846e', '#e0409a', '#3d7bff']
const OBJETIVO = 2400

type Tri = {
  x: number
  y: number
  r: number
  t: number
  fase: number
  v: number
  c: number
  ox: number
  oy: number
}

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
        ox: Math.random() * 1.6 - 0.3,
        oy: Math.random() * 1.6 - 0.3,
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
    let t0 = -1
    const mouse = { x: -9, y: -9 }
    const medir = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      lado = cv.clientWidth
      cv.width = lado * dpr
      cv.height = lado * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      tam = lado / 540
    }
    const pintar = (ms: number) => {
      if (t0 < 0 && ms > 0) t0 = ms
      const t = quieto ? 0 : ms / 1000
      const k = quieto ? 1 : Math.min(1, (ms - (t0 < 0 ? ms : t0)) / 2600)
      const ease = 1 - (1 - k) ** 4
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
          const dl = Math.min(1, Math.max(0, (ease * 1.3 - q.fase / 14) / 1))
          let nx = q.ox + (q.x - q.ox) * dl + dx * resp * 0.025
          let ny = q.oy + (q.y - q.oy) * dl + dy * resp * 0.025 + Math.cos(t * 0.6 + q.fase) * 0.003
          const mx = nx - mouse.x
          const my = ny - mouse.y
          const md = Math.hypot(mx, my)
          if (md < 0.16 && md > 0) {
            const f = (1 - md / 0.16) ** 2 * 0.07
            nx += (mx / md) * f
            ny += (my / md) * f
          }
          const x = nx * lado
          const y = ny * lado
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
    const alMouse = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      mouse.x = (e.clientX - r.left) / r.width
      mouse.y = (e.clientY - r.top) / r.height
    }
    window.addEventListener('pointermove', alMouse)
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
      window.removeEventListener('pointermove', alMouse)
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
