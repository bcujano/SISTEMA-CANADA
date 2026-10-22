import type { ReactNode } from 'react'

const T = { stroke: '#000', strokeWidth: 3, strokeLinejoin: 'round' as const }

/** Avioncito de papel. */
export function Avion({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden>
      <path d="M4 34 L116 4 L84 66 L62 44 Z" fill="#f9f5f2" {...T} />
      <path d="M62 44 L116 4 L56 52 Z" fill="#b5c995" {...T} />
    </svg>
  )
}

/** Borde rasgado de papel: se pone arriba de una sección con el color de esa sección. */
export function Rasgado({ color, abajo = false }: { color: string; abajo?: boolean }) {
  return (
    <svg
      className={`pa-rasgado${abajo ? ' pa-rasgado-b' : ''}`}
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        fill={color}
        d="M0 40 L0 22 L40 8 L80 24 L130 6 L170 22 L220 10 L270 26 L320 8 L360 20 L410 4 L460 24 L510 10 L560 26 L610 6 L650 20 L700 8 L750 26 L800 10 L850 24 L900 6 L950 22 L1000 8 L1050 24 L1100 10 L1150 22 L1200 12 L1200 40 Z"
      />
    </svg>
  )
}

/** Hoja de arce suelta para confeti y adornos. */
export function Hoja({ color = '#c94245', className }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden>
      <path
        fill={color}
        {...T}
        d="M60 4 L69 26 L86 19 L81 44 L105 37 L95 61 L114 69 L86 87 L91 100 L65 95 L65 122 L55 122 L55 95 L29 100 L34 87 L6 69 L25 61 L15 37 L39 44 L34 19 L51 26 Z"
      />
    </svg>
  )
}

/** Tres ilustraciones de los pasos: una hoja con tu historia, tres puertas, un sendero con bandera. */
export function Historia() {
  return (
    <svg viewBox="0 0 260 200" className="pa-ilu" aria-hidden>
      <rect
        x="40"
        y="24"
        width="150"
        height="160"
        rx="6"
        fill="#f9f5f2"
        {...T}
        transform="rotate(-6 115 104)"
      />
      <g stroke="#000" strokeWidth="3" strokeLinecap="round" transform="rotate(-6 115 104)">
        <path d="M62 60 H168 M62 86 H150 M62 112 H168 M62 138 H120" />
      </g>
      <circle cx="196" cy="62" r="30" fill="#f4ed36" {...T} />
      <circle cx="187" cy="58" r="4" fill="#000" />
      <circle cx="205" cy="58" r="4" fill="#000" />
      <path
        d="M185 72 Q196 82 207 72"
        fill="none"
        stroke="#000"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M188 150 L228 118 L236 130 L196 164 Z" fill="#c94245" {...T} />
    </svg>
  )
}

export function Puertas() {
  return (
    <svg viewBox="0 0 260 200" className="pa-ilu" aria-hidden>
      <path d="M10 188 H250" stroke="#000" strokeWidth="3" strokeLinecap="round" />
      {[
        ['#f8c1ba', 20, 70, 'M20 188 V86 Q20 56 50 56 Q80 56 80 86 V188'],
        ['#f4ed36', 94, 40, 'M94 188 V58 Q94 20 130 20 Q166 20 166 58 V188'],
        ['#b5c995', 180, 90, 'M180 188 V106 Q180 76 210 76 Q240 76 240 106 V188'],
      ].map(([c, x, , d]) => (
        <path key={String(x)} d={String(d)} fill={String(c)} {...T} />
      ))}
      <circle cx="68" cy="130" r="5" fill="#000" />
      <circle cx="154" cy="124" r="5" fill="#000" />
      <circle cx="228" cy="140" r="5" fill="#000" />
      <path d="M130 20 L130 6" stroke="#000" strokeWidth="3" />
      <path d="M130 6 L150 12 L130 18 Z" fill="#c94245" {...T} />
    </svg>
  )
}

export function Sendero() {
  return (
    <svg viewBox="0 0 260 200" className="pa-ilu" aria-hidden>
      <path d="M0 190 L70 90 L110 140 L170 50 L260 190 Z" fill="#8584bd" {...T} />
      <path d="M170 50 L146 86 L162 82 L172 96 L186 80 L200 86 Z" fill="#f9f5f2" {...T} />
      <path
        d="M20 192 Q100 160 90 130 Q80 100 150 96"
        className="pa-camino"
        fill="none"
        stroke="#000"
        strokeWidth="4"
        strokeDasharray="4 10"
        strokeLinecap="round"
      />
      <path d="M150 96 V56" stroke="#000" strokeWidth="3" />
      <path d="M150 56 L194 68 L150 82 Z" fill="#c94245" {...T} />
    </svg>
  )
}

/** Montañas en capas con un lago, para el cierre. */
export function Montanas({ children }: { children?: ReactNode }) {
  return (
    <svg
      viewBox="0 0 1200 300"
      preserveAspectRatio="xMidYMax slice"
      className="pa-montes"
      aria-hidden
    >
      {children}
    </svg>
  )
}

export const CAPAS_MONTE = [
  {
    c: '#ac4f98',
    d: 'M0 300 V170 L140 80 L260 160 L380 60 L520 170 L640 90 L780 180 L920 70 L1060 160 L1200 100 V300 Z',
  },
  {
    c: '#61609a',
    d: 'M0 300 V210 L120 140 L240 210 L400 120 L560 220 L720 150 L880 230 L1040 140 L1200 220 V300 Z',
  },
  {
    c: '#375027',
    d: 'M0 300 V250 L100 200 L200 250 L330 190 L460 255 L600 205 L760 260 L900 200 L1050 258 L1200 210 V300 Z',
  },
]

/** Mapa de Canadá dibujado a mano, con tres puntos que laten. Solo adorno. */
export function Mapa() {
  return (
    <svg viewBox="0 0 400 280" className="pa-mapa" aria-hidden>
      <path
        d="M24 168 L46 122 L38 84 L88 52 L120 22 L180 32 L232 20 L300 50 L332 92 L384 70 L364 122 L332 142 L352 182 L302 202 L270 192 L242 232 L190 222 L150 242 L90 236 L58 214 Z"
        fill="#b5c995"
        stroke="#000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M238 108 L282 118 L276 160 L246 166 L228 140 Z"
        fill="#8584bd"
        stroke="#000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M300 14 L346 18 L330 40 Z M120 262 L170 258 L150 274 Z"
        fill="#b5c995"
        stroke="#000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {[
        [64, 198, 0],
        [294, 192, 0.7],
        [324, 176, 1.4],
      ].map(([x, y, d]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="7" fill="#c94245" stroke="#000" strokeWidth="3" />
          <circle cx={x} cy={y} r="7" className="pa-pulso" style={{ animationDelay: `${d}s` }} />
        </g>
      ))}
    </svg>
  )
}
