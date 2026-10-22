import type { CSSProperties } from 'react'

/** Hoja de arce de once puntas, dibujada con rectas. */
export function Arce({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path
        fill="currentColor"
        d="M50 2 61 22 68 15 67 40 76 35 73 45 94 31 88 58 97 61 77 77 81 86 55 80 55 98 45 98 45 80 19 86 23 77 3 61 12 58 6 31 27 45 24 35 33 40 32 15 39 22Z"
      />
    </svg>
  )
}

/** Montañas en tres capas, con la capa del frente más clara. */
export function Montanas({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="dp-m1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b13f5" stopOpacity="0.5" />
          <stop offset="1" stopColor="#1c1624" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        fill="url(#dp-m1)"
        d="M0 230 160 120 270 190 420 70 560 200 700 110 850 210 1010 60 1160 180 1290 110 1440 200V320H0Z"
      />
      <path
        fill="#2d2734"
        opacity="0.9"
        d="M0 270 130 200 250 250 400 160 540 262 700 190 860 266 1020 170 1180 258 1320 200 1440 262V320H0Z"
      />
      <path
        fill="#1c1624"
        d="M0 300 200 250 340 292 520 232 680 296 880 244 1040 298 1220 240 1440 298V320H0Z"
      />
    </svg>
  )
}

/** Puerta de bóveda: anillos que giran en sentidos opuestos y una hoja al centro. */
export function Boveda({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <g className="dp-gira" style={{ transformOrigin: '200px 200px' }}>
        <circle
          cx="200"
          cy="200"
          r="190"
          fill="none"
          stroke="#b997ff"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="3 14"
          strokeLinecap="round"
        />
        {Array.from({ length: 24 }, (_, i) => (
          <rect
            // biome-ignore lint/suspicious/noArrayIndexKey: marcas fijas
            key={i}
            x="197"
            y="6"
            width="6"
            height={i % 6 === 0 ? 22 : 10}
            rx="3"
            fill="#b997ff"
            opacity={i % 6 === 0 ? 0.9 : 0.4}
            transform={`rotate(${i * 15} 200 200)`}
          />
        ))}
      </g>
      <g className="dp-gira dp-inversa" style={{ transformOrigin: '200px 200px' }}>
        <circle
          cx="200"
          cy="200"
          r="140"
          fill="none"
          stroke="#ff5632"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeDasharray="60 20 6 20"
        />
        <circle cx="200" cy="60" r="7" fill="#ff5632" />
      </g>
      <circle cx="200" cy="200" r="96" fill="#2d2734" stroke="#b997ff" strokeOpacity="0.4" />
      <path
        fill="#00f575"
        transform="translate(158 158) scale(0.84)"
        d="M50 2 61 22 68 15 67 40 76 35 73 45 94 31 88 58 97 61 77 77 81 86 55 80 55 98 45 98 45 80 19 86 23 77 3 61 12 58 6 31 27 45 24 35 33 40 32 15 39 22Z"
      />
    </svg>
  )
}

/** Mapa de puntos de Canadá, tosco pero reconocible, con ciudades que pulsan. */
export function MapaPuntos({ className }: { className?: string }) {
  const puntos: [number, number][] = []
  const forma: [number, number][] = [
    [3, 9],
    [2, 12],
    [3, 14],
    [4, 15],
    [4, 15],
    [4, 14],
    [3, 11],
    [2, 8],
  ]
  forma.forEach(([desde, hasta], fila) => {
    for (let k = 0; k < hasta; k++) puntos.push([desde + k, fila])
  })
  const vivos = new Set([5, 17, 31, 45, 52, 60])
  return (
    <svg viewBox="0 0 300 160" className={className} aria-hidden>
      {puntos.map(([c, f], i) => (
        <circle
          key={`${c}-${f}`}
          cx={c * 17 + 12 + (f % 2) * 8}
          cy={f * 19 + 10}
          r={vivos.has(i) ? 3.6 : 2.2}
          fill={vivos.has(i) ? '#00f575' : '#b997ff'}
          opacity={vivos.has(i) ? 1 : 0.38}
          className={vivos.has(i) ? 'dp-pulso' : undefined}
          style={{ animationDelay: `${(i % 7) * 0.35}s` }}
        />
      ))}
    </svg>
  )
}
