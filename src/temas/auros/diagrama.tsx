/** Hoja de arce propia, trazo simple. */
export function Arce({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
      <path d="M50 4 L58 22 L72 16 L68 42 L90 34 L82 54 L96 60 L68 74 L72 84 L54 80 L54 98 L46 98 L46 80 L28 84 L32 74 L4 60 L18 54 L10 34 L32 42 L28 16 L42 22 Z" />
    </svg>
  )
}

const NODOS = [
  { id: 'BC', x: 70, y: 210 },
  { id: 'AB', x: 150, y: 140 },
  { id: 'SK', x: 235, y: 215 },
  { id: 'MB', x: 320, y: 150 },
  { id: 'ON', x: 410, y: 235 },
  { id: 'QC', x: 495, y: 160 },
  { id: 'NB', x: 560, y: 250 },
  { id: 'NS', x: 640, y: 195 },
  { id: 'PE', x: 600, y: 105 },
  { id: 'NL', x: 690, y: 85 },
]

const ENLACES: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 4],
  [3, 5],
  [4, 5],
  [4, 6],
  [5, 6],
  [5, 8],
  [6, 7],
  [7, 8],
  [8, 9],
  [7, 9],
  [0, 2],
]

/** Qué nodos se encienden con cada vía: 0 Express Entry, 1 provincias, 2 estudio y trabajo. */
const GRUPOS: number[][] = [
  [1, 3, 4, 5],
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [0, 4, 5, 6, 7],
]

/** Diagrama molecular: la red de provincias; según la vía activa se encienden unos nodos u otros. */
export function Diagrama({ activa = 1 }: { activa?: number }) {
  const on = GRUPOS[activa] ?? []
  return (
    <svg
      viewBox="0 0 760 340"
      className="a-diagrama"
      role="img"
      aria-label="Red de las diez provincias de Canadá conectadas entre sí"
    >
      {ENLACES.map(([a, b]) => {
        const p = NODOS[a]
        const q = NODOS[b]
        if (!p || !q) return null
        const luz = on.includes(a) && on.includes(b)
        return (
          <line
            key={`${a}-${b}`}
            x1={p.x}
            y1={p.y}
            x2={q.x}
            y2={q.y}
            className={luz ? 'a-enlace a-enlace-on' : 'a-enlace'}
          />
        )
      })}
      {NODOS.map((n, i) => {
        const luz = on.includes(i)
        const r = i % 3 === 0 ? 17 : 12
        return (
          <g key={n.id} className={luz ? 'a-nodo a-nodo-on' : 'a-nodo'}>
            {luz && <circle cx={n.x} cy={n.y} r={r} className="a-pulso" />}
            <circle cx={n.x} cy={n.y} r={r} className="a-nodo-c" />
            <text x={n.x} y={n.y + r + 19} textAnchor="middle">
              {n.id}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
