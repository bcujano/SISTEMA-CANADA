/** Grabados propios en tinta sobre cartulina. Todos usan solo los colores del diseño. */
const TINTA = '#1d1d1b'
const HUESO = '#cdc6be'
const CARBON = '#69645f'
const PERGAMINO = '#e2dedb'

function Marco({ children, titulo }: { children: React.ReactNode; titulo: string }) {
  return (
    <svg viewBox="0 0 300 220" className="m-grabado" role="img" aria-label={titulo}>
      <rect width="300" height="220" fill={PERGAMINO} />
      <rect x="8" y="8" width="284" height="204" fill="none" stroke={TINTA} strokeWidth="1.5" />
      {children}
    </svg>
  )
}

const rayas = (x: number, y: number, w: number, h: number, paso = 6) =>
  Array.from({ length: Math.floor(h / paso) }, (_, i) => i * paso).map((d) => (
    <line key={d} x1={x} x2={x + w} y1={y + d} y2={y + d} />
  ))

export function Maleta() {
  return (
    <Marco titulo="Grabado de una maleta de viaje">
      <path d="M118 62v-14h64v14" fill="none" stroke={TINTA} strokeWidth="6" />
      <rect
        x="60"
        y="62"
        width="180"
        height="116"
        rx="6"
        fill={HUESO}
        stroke={TINTA}
        strokeWidth="3"
      />
      <g stroke={TINTA} strokeWidth="1">
        {rayas(66, 68, 168, 104, 5)}
      </g>
      <rect x="60" y="106" width="180" height="14" fill={TINTA} />
      <rect
        x="138"
        y="100"
        width="24"
        height="26"
        fill={PERGAMINO}
        stroke={TINTA}
        strokeWidth="2"
      />
      <path d="M76 178v14M224 178v14" stroke={TINTA} strokeWidth="5" />
      <circle cx="84" cy="144" r="14" fill={PERGAMINO} stroke={TINTA} strokeWidth="2" />
      <path d="M84 134l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z" fill={CARBON} />
    </Marco>
  )
}

export function Mapa() {
  return (
    <Marco titulo="Grabado de un mapa con una ruta">
      <path
        d="M40 70l60-14 54 16 56-18 50 14v94l-50-14-56 18-54-16-60 14z"
        fill={HUESO}
        stroke={TINTA}
        strokeWidth="3"
      />
      <path d="M100 56v94M154 72v94M210 54v94" stroke={TINTA} strokeWidth="1.5" />
      <g stroke={CARBON} strokeWidth="1">
        {rayas(44, 80, 52, 60, 5)}
      </g>
      <g stroke={CARBON} strokeWidth="1">
        {rayas(158, 100, 48, 50, 5)}
      </g>
      <path
        d="M60 140C90 100 120 150 150 110s60-30 92-50"
        fill="none"
        stroke={TINTA}
        strokeWidth="3"
        strokeDasharray="2 7"
        strokeLinecap="round"
        className="m-ruta-p"
      />
      <path d="M242 38l6 14h14l-11 9 4 14-13-8-13 8 4-14-11-9h14z" fill={TINTA} />
    </Marco>
  )
}

export function Tren() {
  return (
    <Marco titulo="Grabado de un tren cruzando el campo">
      <path d="M14 150h272" stroke={TINTA} strokeWidth="3" />
      <g stroke={TINTA} strokeWidth="1.5">
        {Array.from({ length: 22 }, (_, i) => i).map((i) => (
          <line key={`t${i * 13}`} x1={20 + i * 13} x2={14 + i * 13} y1="152" y2="164" />
        ))}
      </g>
      <path d="M20 112l40-44 36 44 30-30 40 30z" fill={HUESO} stroke={TINTA} strokeWidth="2" />
      <rect x="64" y="94" width="128" height="50" fill={TINTA} />
      <rect x="192" y="76" width="44" height="68" fill={TINTA} />
      <rect x="200" y="86" width="28" height="22" fill={PERGAMINO} />
      <rect x="72" y="52" width="14" height="42" fill={TINTA} />
      <path
        d="M76 44c-8-10 6-16 0-26M88 40c-8-10 6-16 0-26"
        fill="none"
        stroke={CARBON}
        strokeWidth="3"
        className="m-humo"
      />
      {[84, 130, 176, 220].map((x) => (
        <g key={x} className="m-rueda">
          <circle cx={x} cy="146" r="12" fill={PERGAMINO} stroke={TINTA} strokeWidth="4" />
          <path d={`M${x - 9} 146h18M${x} 137v18`} stroke={TINTA} strokeWidth="2" />
        </g>
      ))}
      <path d="M236 126h22l-10 20h-12z" fill={TINTA} />
    </Marco>
  )
}

export function Arce() {
  return (
    <Marco titulo="Grabado de una hoja de arce">
      <path
        d="M150 28l12 30 17-9-6 44 26-18-4 26 26-5-12 22 18 8-40 26 4 14-34-5v38h-12v-38l-34 5 4-14-40-26 18-8-12-22 26 5-4-26 26 18-6-44 17 9z"
        fill={HUESO}
        stroke={TINTA}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M150 168V70M150 120l-38-24M150 120l38-24M150 140l-30-8M150 140l30-8"
        stroke={TINTA}
        strokeWidth="1.5"
      />
    </Marco>
  )
}

export function Aviso() {
  return (
    <Marco titulo="Grabado de un tablón de avisos">
      <rect x="60" y="40" width="180" height="140" fill={HUESO} stroke={TINTA} strokeWidth="3" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={74 + i * 54}
            y="56"
            width="44"
            height="52"
            fill={PERGAMINO}
            stroke={TINTA}
            strokeWidth="1.5"
          />
          <g stroke={TINTA} strokeWidth="1.5">
            {rayas(80 + i * 54, 64, 32, 36, 6)}
          </g>
          <circle cx={96 + i * 54} cy="56" r="3" fill={TINTA} />
        </g>
      ))}
      <rect
        x="74"
        y="122"
        width="152"
        height="46"
        fill={PERGAMINO}
        stroke={TINTA}
        strokeWidth="1.5"
      />
      <g stroke={TINTA} strokeWidth="1.5">
        {rayas(82, 130, 136, 30, 7)}
      </g>
    </Marco>
  )
}

export function Edificio() {
  return (
    <Marco titulo="Grabado de un edificio de oficinas">
      <rect x="84" y="50" width="132" height="130" fill={HUESO} stroke={TINTA} strokeWidth="3" />
      <path d="M72 50h156l-78-26z" fill={TINTA} />
      {Array.from({ length: 12 }, (_, i) => i).map((i) => (
        <rect
          key={`v${i * 7}`}
          x={96 + (i % 4) * 30}
          y={64 + Math.floor(i / 4) * 34}
          width="18"
          height="22"
          fill={i % 5 === 0 ? TINTA : PERGAMINO}
          stroke={TINTA}
          strokeWidth="1.5"
        />
      ))}
      <rect x="138" y="152" width="24" height="28" fill={TINTA} />
    </Marco>
  )
}

/** Estrella del acento, en Ember Orange. */
export function Estrella({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 1l3 8 8 .5-6.3 5 2.3 8L12 18l-7 4.5 2.3-8L1 9.5 9 9z" fill="#c03f13" />
    </svg>
  )
}

/** Sol naranja del sello postal. */
export function Sol() {
  return (
    <svg viewBox="0 0 120 120" className="m-sol" aria-hidden>
      <g stroke="#c03f13" strokeWidth="5" strokeLinecap="butt">
        {Array.from({ length: 16 }, (_, i) => i).map((i) => (
          <line
            key={`r${i * 22.5}`}
            x1="60"
            y1="6"
            x2="60"
            y2="24"
            transform={`rotate(${i * 22.5} 60 60)`}
          />
        ))}
      </g>
      <circle cx="60" cy="60" r="30" fill="#c03f13" />
    </svg>
  )
}
