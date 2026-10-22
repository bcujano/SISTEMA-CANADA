import { Paralaje } from '../comun/paralaje'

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

export const HOJA =
  'M50 2 L57 15 L63 11 L64 30 L76 22 L74 38 L92 34 L86 50 L99 53 L80 67 L84 76 L56 71 L54 96 L46 96 L44 71 L16 76 L20 67 L1 53 L14 50 L8 34 L26 38 L24 22 L36 30 L37 11 L43 15 Z'

/** Cordillera de triángulos de contorno en tres capas; cada capa se mueve a su ritmo con el scroll. */
export function Montanas() {
  const capas = [
    { v: 0.1, c: '#3d7bff', h: 60, n: 9, s: 11 },
    { v: 0.2, c: '#8052ff', h: 90, n: 7, s: 23 },
    { v: 0.32, c: '#15846e', h: 120, n: 5, s: 37 },
  ]
  return (
    <div className="da-montanas" aria-hidden="true">
      {capas.map((c) => {
        const r = azar(c.s)
        const picos = Array.from({ length: c.n }, (_, i) => ({
          x: (i + 0.2 + r() * 0.6) * (1200 / c.n),
          h: c.h * (0.55 + r() * 0.6),
          w: 90 + r() * 90,
        }))
        return (
          <Paralaje key={c.s} velocidad={c.v} className="da-capa">
            <svg
              viewBox="0 0 1200 160"
              preserveAspectRatio="none"
              focusable="false"
              aria-hidden="true"
            >
              {picos.map((p) => (
                <g key={p.x} fill="none" stroke={c.c} strokeWidth="1">
                  <polygon points={`${p.x - p.w},160 ${p.x},${160 - p.h} ${p.x + p.w},160`} />
                  <polyline
                    points={`${p.x},${160 - p.h} ${p.x - p.w * 0.25},160 ${p.x + p.w * 0.15},${160 - p.h * 0.45} ${p.x + p.w * 0.45},160`}
                    opacity="0.5"
                  />
                </g>
              ))}
            </svg>
          </Paralaje>
        )
      })}
    </div>
  )
}

/** Hoja de arce de contorno que gira despacio dentro de un anillo de triángulos. */
export function HojaOrbita() {
  const r = azar(31)
  const tri = Array.from({ length: 36 }, (_, i) => ({
    i,
    a: (i / 36) * 360,
    s: 3 + r() * 4,
    c: COLORES[i % COLORES.length],
  }))
  return (
    <svg className="da-orbita" viewBox="-60 -60 120 120" aria-hidden="true" focusable="false">
      <g className="da-gira">
        {tri.map((t) => (
          <polygon
            key={t.i}
            points={`0,${-t.s} ${t.s * 0.87},${t.s * 0.5} ${-t.s * 0.87},${t.s * 0.5}`}
            transform={`rotate(${t.a}) translate(0 -52) rotate(${t.a * 3})`}
            fill="none"
            stroke={t.c}
            strokeWidth="0.6"
          />
        ))}
      </g>
      <g transform="translate(-26 -26) scale(0.52)">
        <path d={HOJA} fill="none" stroke="#ffb829" strokeWidth="1.2" className="da-hoja-trazo" />
      </g>
    </svg>
  )
}
