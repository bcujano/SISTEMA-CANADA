import { HOJA_D } from './hoja'

const LAPIZ = (x: number, y: number, giro: number, cuerpo: string) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <rect x="4" y="6" width="560" height="26" rx="3" fill="#000" opacity="0.28" />
    <rect x="0" y="0" width="520" height="26" fill={cuerpo} />
    <rect x="0" y="0" width="520" height="7" fill="#ffedd7" opacity="0.18" />
    <rect x="520" y="-1" width="26" height="28" fill="#b9b2a6" />
    <rect x="528" y="-1" width="4" height="28" fill="#6c5f51" />
    <rect x="546" y="2" width="14" height="22" rx="4" fill="#d98aa0" />
    <rect x="-1" y="-1" width="3" height="28" fill="#000" opacity="0.3" />
  </g>
)

const LAPIZ_PUNTA = (x: number, y: number, giro: number, cuerpo: string) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <rect x="4" y="6" width="420" height="26" rx="3" fill="#000" opacity="0.25" />
    <rect x="0" y="0" width="360" height="26" fill={cuerpo} />
    <rect x="0" y="0" width="360" height="7" fill="#ffedd7" opacity="0.18" />
    <polygon points="360,0 420,10 420,16 360,26" fill="#e3c08f" />
    <polygon points="404,8 424,12.5 404,18" fill="#2b2622" />
  </g>
)

/** «Fotografía» cenital: tapete verde, lápices, cuchilla, clip y una hoja de arce de corcho con un mapa. */
export function Mesa() {
  return (
    <svg
      className="mesa"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
    >
      <defs>
        <filter id="oz-grano" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.5 0" />
        </filter>
        <radialGradient id="oz-vineta" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.45" stopColor="#100904" stopOpacity="0" />
          <stop offset="1" stopColor="#100904" stopOpacity="0.8" />
        </radialGradient>
        <linearGradient id="oz-corcho" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e1b98a" />
          <stop offset="0.6" stopColor="#b88a5a" />
          <stop offset="1" stopColor="#8a6238" />
        </linearGradient>
        <clipPath id="oz-recorte">
          <path d={HOJA_D} />
        </clipPath>
      </defs>
      <rect width="1600" height="900" fill="#445231" />
      <rect width="1600" height="900" filter="url(#oz-grano)" opacity="0.35" />
      <path
        d="M0 140 H1600 M0 760 H1600 M120 0 V900 M1480 0 V900"
        stroke="#2f3a21"
        strokeWidth="1"
        opacity="0.6"
      />
      {LAPIZ(150, 640, -8, '#c8893a')}
      {LAPIZ_PUNTA(980, 130, 14, '#a14a2a')}
      {LAPIZ(1010, 700, 196, '#d9c7a0')}
      <g transform="translate(300 170) rotate(-24)">
        <rect x="6" y="8" width="360" height="46" rx="8" fill="#000" opacity="0.28" />
        <rect width="230" height="46" rx="8" fill="#241811" />
        <polygon points="230,4 360,14 360,32 230,42" fill="#b9b2a6" />
        <polygon points="230,4 360,14 230,16" fill="#e8e2d6" />
        <circle cx="40" cy="23" r="5" fill="#6c5f51" />
        <circle cx="190" cy="23" r="5" fill="#6c5f51" />
      </g>
      <g
        transform="translate(1290 520) rotate(32)"
        fill="none"
        stroke="#c9c2b6"
        strokeWidth="6"
        strokeLinecap="round"
      >
        <path d="M0 0 H70 a16 16 0 0 1 0 32 H14 a10 10 0 0 1 0 -20 H60" />
        <path
          d="M0 0 H70 a16 16 0 0 1 0 32 H14 a10 10 0 0 1 0 -20 H60"
          stroke="#000"
          opacity="0.25"
          transform="translate(3 5)"
        />
      </g>
      <g transform="translate(640 150) scale(3.2)">
        <path d={HOJA_D} fill="#000" opacity="0.3" transform="translate(2 3)" />
        <path d={HOJA_D} fill="url(#oz-corcho)" />
        <g
          clipPath="url(#oz-recorte)"
          fill="none"
          stroke="#6c5f51"
          strokeWidth="0.35"
          opacity="0.8"
        >
          <path d="M10 30 Q40 20 90 34 M8 44 Q50 36 96 50 M14 58 Q50 54 88 66 M20 74 Q50 70 80 80" />
          <path
            d="M30 10 Q36 50 28 90 M52 6 Q58 50 50 96 M72 12 Q74 50 70 90"
            strokeDasharray="1.4 1.4"
          />
        </g>
        <path d={HOJA_D} fill="none" stroke="#ffedd7" strokeOpacity="0.35" strokeWidth="0.5" />
      </g>
      <rect width="1600" height="900" fill="url(#oz-vineta)" />
    </svg>
  )
}
