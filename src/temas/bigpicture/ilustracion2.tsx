import { I } from './ilustracion'

const P = {
  fill: 'none',
  stroke: I,
  strokeWidth: 4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** Paso 1: una libreta abierta con tu historia y un lápiz. */
export function PilarHistoria() {
  return (
    <svg viewBox="0 0 300 300" className="pilar-svg" aria-hidden>
      <circle cx="150" cy="160" r="120" fill="#e1e1e1" />
      <g {...P} fill="#fff">
        <path d="M60 90 H148 Q150 90 150 92 V228 Q150 226 148 226 H60Z" />
        <path d="M240 90 H152 Q150 90 150 92 V228 Q150 226 152 226 H240Z" />
      </g>
      <g {...P} strokeWidth="3">
        <path d="M76 120 H132 M76 142 H122 M76 164 H132 M76 186 H112" />
        <path d="M168 120 H224 M168 142 H214" className="traza" />
      </g>
      <g {...P} fill="#121212" transform="rotate(38 200 190)">
        <rect x="190" y="150" width="20" height="84" rx="4" fill="#fff" />
        <path d="M190 234 L200 256 L210 234Z" />
      </g>
      <path
        className="giro-lento"
        d="M232 70 C233 78 237 82 245 83 C237 84 233 88 232 96 C231 88 227 84 219 83 C227 82 231 78 232 70Z"
        fill={I}
      />
    </svg>
  )
}

/** Paso 2: tres puertas, una abierta con luz. */
export function PilarPuertas() {
  return (
    <svg viewBox="0 0 300 300" className="pilar-svg" aria-hidden>
      <circle cx="150" cy="160" r="120" fill="#e1e1e1" />
      <path d="M150 90 L248 262 H52Z" fill="#fff" opacity="0.7" className="luz" />
      <g {...P} fill="#fff">
        <path d="M40 250 V130 Q40 100 62 100 Q84 100 84 130 V250Z" />
        <path d="M216 250 V130 Q216 100 238 100 Q260 100 260 130 V250Z" />
        <path d="M110 250 V96 Q110 62 150 62 Q190 62 190 96 V250Z" fill="#121212" />
      </g>
      <path
        d="M118 250 V98 Q118 70 150 70 L172 80 V250Z"
        fill="#f1f1f1"
        stroke={I}
        strokeWidth="4"
        className="hoja-puerta"
      />
      <g fill={I}>
        <circle cx="74" cy="180" r="4" />
        <circle cx="226" cy="180" r="4" />
        <circle cx="160" cy="170" r="4" />
      </g>
      <path {...P} d="M20 252 H280" />
    </svg>
  )
}

/** Paso 3: un camino que sube la colina hasta una hoja de arce. */
export function PilarCamino() {
  return (
    <svg viewBox="0 0 300 300" className="pilar-svg" aria-hidden>
      <circle cx="150" cy="160" r="120" fill="#e1e1e1" />
      <path
        d="M20 250 L110 140 L160 190 L220 110 L290 250Z"
        fill="#fff"
        stroke={I}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        className="ruta"
        d="M50 262 C120 262 90 220 150 214 C210 208 160 160 210 130"
        fill="none"
        stroke={I}
        strokeWidth="4"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />
      <g transform="translate(196 62) scale(0.5)" className="flota">
        <path
          d="M50 0 L58 20 L72 12 L68 38 L96 30 L84 52 L100 62 L74 74 L78 88 L56 82 L56 108 L44 108 L44 82 L22 88 L26 74 L0 62 L16 52 L4 30 L32 38 L28 12 L42 20 Z"
          fill="#121212"
        />
      </g>
      <g {...P} fill="#fff" transform="translate(40 232)">
        <path d="M0 0 C-12 -16 -10 -34 0 -34 C10 -34 12 -16 0 0Z" />
        <circle cx="0" cy="-22" r="4" fill="#121212" />
      </g>
    </svg>
  )
}

/** Dos burbujas de conversación; en la primera, puntos que "escriben". */
export function Burbuja() {
  return (
    <svg
      viewBox="0 0 400 360"
      className="burbuja-svg"
      role="img"
      aria-label="Asistente virtual automático"
    >
      <g {...P} strokeWidth="5">
        <path
          d="M60 20 H340 Q370 20 370 50 V150 Q370 180 340 180 H150 L100 226 V180 H60 Q30 180 30 150 V50 Q30 20 60 20Z"
          fill="#fff"
        />
        <path
          d="M120 214 H340 Q370 214 370 244 V300 Q370 330 340 330 H330 V352 L296 330 H120 Q90 330 90 300 V244 Q90 214 120 214Z"
          fill="#121212"
        />
      </g>
      <g {...P} strokeWidth="4">
        <path d="M66 56 H250 M66 80 H190" />
      </g>
      <g fill={I} className="puntos">
        <circle cx="70" cy="140" r="9" />
        <circle cx="106" cy="140" r="9" />
        <circle cx="142" cy="140" r="9" />
      </g>
      <g stroke="#f1f1f1" strokeWidth="4" strokeLinecap="round">
        <path d="M122 254 H330 M122 278 H280 M122 302 H250" />
      </g>
    </svg>
  )
}

/** Mapa simplificado de Canadá con una ruta que llega desde el sur. */
export function MapaCanada({ claro }: { claro?: boolean }) {
  const c = claro ? '#f1f1f1' : I
  return (
    <svg viewBox="0 0 600 460" className="mapa-svg" role="img" aria-label="Ruta hacia Canadá">
      <g fill={claro ? '#1d1d1d' : '#fff'} stroke={c} strokeWidth="3" strokeLinejoin="round">
        <path d="M40 240 L70 196 L58 146 L110 114 L150 64 L230 74 L254 44 L330 54 L384 32 L444 64 L524 54 L566 94 L524 134 L546 174 L504 214 L474 204 L452 254 L420 294 L380 284 L350 316 L300 296 L250 306 L200 276 L140 296 L90 276Z" />
        <ellipse cx="300" cy="22" rx="46" ry="12" />
        <ellipse cx="410" cy="16" rx="30" ry="9" />
        <path d="M500 280 l30 -10 18 14 -22 16Z" />
      </g>
      <g stroke={c} strokeWidth="2" fill="none" opacity="0.5">
        <path d="M150 64 L200 160 L250 306 M384 32 L360 160 L380 284 M524 54 L440 170 L452 254" />
      </g>
      <path
        className="ruta"
        d="M200 452 C220 400 300 400 340 350 C380 320 400 300 430 262"
        fill="none"
        stroke={c}
        strokeWidth="4"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />
      <g className="pin" transform="translate(430 262)">
        <circle r="26" fill="none" stroke={c} strokeWidth="2" className="onda" />
        <circle r="9" fill={c} />
      </g>
      {[
        [150, 150],
        [300, 200],
        [250, 120],
        [490, 160],
      ].map(([x, y], i) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="5"
          fill={c}
          className="punto"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
    </svg>
  )
}
