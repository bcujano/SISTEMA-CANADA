const COLORES: string[] = ['#8052ff', '#ffb829', '#15846e', '#e0409a', '#3d7bff']

/** Pseudoaleatorio con semilla: mismo resultado en servidor y cliente. */
function azar(semilla: number) {
  let s = semilla
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

/** Triángulos ambientales dispersos, a baja opacidad, detrás de todo. */
export function Ambiente() {
  const r = azar(7)
  const items = Array.from({ length: 46 }, (_, i) => ({
    i,
    x: r() * 96 + 2,
    y: r() * 96 + 1,
    s: 10 + r() * 22,
    g: Math.floor(r() * 360),
    c: COLORES[Math.floor(r() * COLORES.length)],
  }))
  return (
    <svg className="da-ambiente" aria-hidden="true" focusable="false">
      {items.map((t) => (
        <svg
          key={t.i}
          aria-hidden="true"
          x={`${t.x}%`}
          y={`${t.y}%`}
          width={t.s}
          height={t.s}
          viewBox="-6 -6 12 12"
        >
          <polygon
            points="0,-5 4.3,3.5 -4.3,3.5"
            transform={`rotate(${t.g})`}
            fill="none"
            stroke={t.c}
            strokeWidth="0.5"
          />
        </svg>
      ))}
    </svg>
  )
}

/** Visual de sección: un racimo de triángulos de contorno siguiendo una forma, sin cajas ni bordes. */
export function Constelacion({
  forma,
  semilla,
}: {
  forma: 'anillo' | 'camino' | 'rayos'
  semilla: number
}) {
  const r = azar(semilla * 97)
  const n = 90
  const pts = Array.from({ length: n }, (_, i) => {
    const u = i / n
    let x: number
    let y: number
    if (forma === 'anillo') {
      const a = u * Math.PI * 2
      const rad = 38 + r() * 8
      x = 50 + Math.cos(a) * rad
      y = 50 + Math.sin(a) * rad
    } else if (forma === 'camino') {
      x = 6 + u * 88 + (r() - 0.5) * 8
      y = 50 + Math.sin(u * Math.PI * 2.4) * 26 + (r() - 0.5) * 10
    } else {
      const a = (i % 9) * ((Math.PI * 2) / 9)
      const rad = 6 + (Math.floor(i / 9) + r()) * 4
      x = 50 + Math.cos(a) * rad
      y = 50 + Math.sin(a) * rad
    }
    return { i, x, y, s: 2 + r() * 3.2, g: r() * 360, c: COLORES[Math.floor(r() * COLORES.length)] }
  })
  return (
    <svg className="da-constelacion" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {pts.map((p) => (
        <polygon
          key={p.i}
          points={`0,${-p.s} ${p.s * 0.87},${p.s * 0.5} ${-p.s * 0.87},${p.s * 0.5}`}
          transform={`translate(${p.x} ${p.y}) rotate(${p.g})`}
          fill="none"
          stroke={p.c}
          strokeWidth="0.35"
        />
      ))}
    </svg>
  )
}
