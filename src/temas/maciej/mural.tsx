'use client'

import { useEffect, useId, useRef } from 'react'

const W = 1200
const N = 26
const COLORES = [
  '#e0443e',
  '#2f6fe0',
  '#f2c230',
  '#3cae5c',
  '#ee7fb2',
  '#7a4be0',
  '#ff8a2b',
  '#27c2c2',
  '#f0605a',
  '#4b86ee',
  '#f7d055',
  '#5fcf80',
  '#b78cff',
  '#ff9fc9',
  '#ffb347',
  '#6fe0e0',
  '#d93a68',
  '#3f9bff',
  '#e8b923',
  '#2fa06a',
  '#c46bff',
  '#ff7a45',
  '#1fb3a3',
  '#ff5c8a',
  '#7aa7ff',
  '#ffd24a',
]

type Raton = { x: number; y: number } | null

const f1 = (n: number) => n.toFixed(1)

/** Mancha orgánica: nueve puntos cuyo radio respira con el tiempo, unidos con curvas suaves. */
function mancha(cx: number, cy: number, r: number, t: number, f: number) {
  const n = 9
  const xs: number[] = []
  const ys: number[] = []
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2
    const rr = r * (1 + 0.22 * Math.sin(t * 1.3 + k * 2.1 + f) + 0.1 * Math.sin(t * 2.3 + k * 3.7))
    xs.push(cx + Math.cos(a) * rr)
    ys.push(cy + Math.sin(a) * rr * 0.9)
  }
  const med = (a: number, b: number) =>
    `${f1(((xs[a] ?? 0) + (xs[b] ?? 0)) / 2)},${f1(((ys[a] ?? 0) + (ys[b] ?? 0)) / 2)}`
  let d = `M${med(n - 1, 0)}`
  for (let k = 0; k < n; k++) d += `Q${f1(xs[k] ?? 0)},${f1(ys[k] ?? 0)} ${med(k, (k + 1) % n)}`
  return `${d}Z`
}

function manchaI(i: number, t: number, alto: number, amp: number, m: Raton, esc: number) {
  const r0 = (46 + ((i * 41) % 62)) * esc
  let r = r0
  const v = 26 + ((i * 13) % 30)
  const ciclo = W + 2 * r0
  let x = ((((i * 173) % W) + t * v) % ciclo) - r0
  let y = 40 + ((i * 97) % (alto - 80)) + Math.sin(t * 0.6 + i) * (30 + ((i * 7) % 40))
  if (m) {
    const d = Math.hypot(m.x - x, m.y - y)
    if (d < 340) {
      const k = (1 - d / 340) ** 2
      x += (m.x - x) * 0.5 * k
      y += (m.y - y) * 0.5 * k
      r *= 1 + 0.4 * k
    }
  }
  return mancha(x, y, r * amp, t, i * 1.7)
}

/**
 * Mural tipográfico: el texto es una ventana y detrás se mueven manchas de color orgánicas
 * que se arman al cargar y se acercan al mouse. Con «reducir movimiento» queda quieto.
 */
export function Mural({
  lineas,
  tamano = 180,
  className = '',
}: {
  lineas: string[]
  tamano?: number
  className?: string
}) {
  const id = `mm${useId().replace(/\W/g, '')}`
  const alto = Math.round(lineas.length * tamano * 1.02 + tamano * 0.15)
  const esc = tamano / 180
  const svg = useRef<SVGSVGElement>(null)
  const paths = useRef<(SVGPathElement | null)[]>([])
  const brillo = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const el = svg.current
    if (!el) return
    const pinta = (t: number, amp: number, m: Raton) => {
      for (let i = 0; i < N; i++)
        paths.current[i]?.setAttribute('d', manchaI(i, t, alto, amp, m, esc))
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pinta(3, 1, null)
      return
    }
    let raton: Raton = null
    let suave = { x: W / 2, y: alto / 2 }
    let visible = true
    let cuadro = 0
    const t0 = performance.now()
    const alMover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width) * W
      const y = ((e.clientY - r.top) / r.height) * alto
      const cerca = e.clientY > r.top - 80 && e.clientY < r.bottom + 80
      raton = cerca ? { x, y } : null
    }
    const io = new IntersectionObserver((e) => {
      visible = e.some((x) => x.isIntersecting)
    })
    io.observe(el)
    const paso = (ahora: number) => {
      cuadro = requestAnimationFrame(paso)
      if (!visible) return
      const real = (ahora - t0) / 1000
      const amp = 1 - (1 - Math.min(1, real / 1.4)) ** 3
      if (raton)
        suave = { x: suave.x + (raton.x - suave.x) * 0.12, y: suave.y + (raton.y - suave.y) * 0.12 }
      pinta(real + 3, amp, raton ? suave : null)
      const b = brillo.current
      if (b) {
        b.setAttribute('cx', f1(suave.x))
        b.setAttribute('cy', f1(suave.y))
        b.setAttribute('opacity', raton ? '0.9' : '0')
      }
    }
    cuadro = requestAnimationFrame(paso)
    window.addEventListener('pointermove', alMover, { passive: true })
    return () => {
      cancelAnimationFrame(cuadro)
      io.disconnect()
      window.removeEventListener('pointermove', alMover)
    }
  }, [alto, esc])

  return (
    <svg
      ref={svg}
      className={`mm-mural ${className}`}
      viewBox={`0 0 ${W} ${alto}`}
      aria-hidden
      focusable="false"
    >
      <defs>
        <clipPath id={id}>
          {lineas.map((l, i) => (
            <text
              key={l}
              x="4"
              y={Math.round(tamano * 0.84 + i * tamano * 1.02)}
              style={{ fontSize: tamano, fontFamily: 'var(--fuente-maciej), Inter, sans-serif' }}
              letterSpacing={-tamano * 0.035}
            >
              {l}
            </text>
          ))}
        </clipPath>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width={W} height={alto} fill="#384270" />
        {COLORES.map((c, i) => (
          <path
            key={c}
            ref={(e) => {
              paths.current[i] = e
            }}
            d={manchaI(i, 3, alto, 1, null, esc)}
            fill={c}
          />
        ))}
        <circle ref={brillo} r="150" cx={W / 2} cy={alto / 2} fill={`url(#${id}g)`} opacity="0" />
      </g>
    </svg>
  )
}
