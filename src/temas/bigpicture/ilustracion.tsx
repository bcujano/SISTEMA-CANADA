/** Todo en cinco neutros: tinta #121212, blanco, #f1f1f1, #e1e1e1 y #c5c5c5. */
export const I = '#121212'
const VALLAS = Array.from({ length: 17 }, (_, i) => i)

const ARCE =
  'M50 0 L58 20 L72 12 L68 38 L96 30 L84 52 L100 62 L74 74 L78 88 L56 82 L56 108 L44 108 L44 82 L22 88 L26 74 L0 62 L16 52 L4 30 L32 38 L28 12 L42 20 Z'

/** Hoja de arce con relleno y trazo; se usa suelta o dentro de otros dibujos. */
export function Hoja({ className, relleno = '#fff' }: { className?: string; relleno?: string }) {
  return (
    <svg viewBox="-4 -4 108 116" className={className} aria-hidden>
      <path d={ARCE} fill={relleno} stroke={I} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M50 30 V104 M50 62 L28 48 M50 62 L72 48" stroke={I} strokeWidth="2" fill="none" />
    </svg>
  )
}

/** Capa lejana del héroe: cielo, sol y cordillera. */
export function CapaCielo() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="capa-svg"
      aria-hidden
    >
      <rect width="1600" height="900" fill="#e1e1e1" />
      <circle cx="1230" cy="250" r="96" fill="#f1f1f1" />
      <circle cx="1230" cy="250" r="140" fill="none" stroke="#f1f1f1" strokeWidth="2" />
      <path
        d="M0 640 L260 330 L430 500 L640 260 L900 560 L1080 400 L1340 620 L1600 420 V900 H0Z"
        fill="#c5c5c5"
      />
      <path
        d="M640 260 l60 80 -40 -20 -30 60 -30 -70 -40 30Z"
        fill="#fff"
        stroke={I}
        strokeWidth="3"
      />
      <path
        d="M260 330 l40 56 -26 -12 -20 40 -20 -50 -30 20Z"
        fill="#fff"
        stroke={I}
        strokeWidth="3"
      />
    </svg>
  )
}

/** Capa media: colinas de línea y un lago con reflejos. */
export function CapaColinas() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="capa-svg"
      aria-hidden
    >
      <path
        d="M0 720 L220 520 L400 650 L700 430 L980 700 L1250 520 L1600 740 V900 H0Z"
        fill="#f1f1f1"
        stroke={I}
        strokeWidth="3"
      />
      <g stroke={I} strokeWidth="3" strokeLinecap="round" fill="none" className="lago">
        <path d="M120 780 H340 M520 800 H760 M1000 780 H1260 M1320 810 H1500" />
      </g>
    </svg>
  )
}

/** Capa cercana: la cerca y dos vallas publicitarias con sus carteles. */
export function CapaVallas() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="capa-svg"
      aria-hidden
    >
      <g stroke={I} strokeWidth="4" fill="none">
        <path d="M0 800 H1600 M0 840 H1600" />
        {VALLAS.map((i) => (
          <path key={i} d={`M${i * 100 + 20} 770 V870`} />
        ))}
      </g>
      <g stroke={I} strokeWidth="4" fill="#fff">
        <path d="M300 800 V620 M308 800 V620" fill="none" />
        <rect x="210" y="540" width="230" height="100" rx="10" />
        <path d="M240 575 H410 M240 600 H360" fill="none" strokeWidth="3" />
        <path d="M1180 800 V640 M1188 800 V640" fill="none" />
        <rect x="1090" y="580" width="200" height="86" rx="10" />
        <path d="M1115 612 H1260 M1115 636 H1210" fill="none" strokeWidth="3" />
      </g>
    </svg>
  )
}

/** Estrella de cuatro puntas. */
export function Destello({ style, blanca }: { style?: React.CSSProperties; blanca?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden className="destello" style={style}>
      <path
        d="M10 0 C11 6 14 9 20 10 C14 11 11 14 10 20 C9 14 6 11 0 10 C6 9 9 6 10 0Z"
        fill={blanca ? '#f1f1f1' : I}
      />
    </svg>
  )
}

export function DivisorDestellos({ blancas }: { blancas?: boolean }) {
  return (
    <div className="destellos" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Destello key={i} blanca={blancas} style={{ animationDelay: `${i * 0.35}s` }} />
      ))}
    </div>
  )
}

/** Globo de línea que "gira": los meridianos se aplanan y vuelven. */
export function Globo() {
  return (
    <svg viewBox="0 0 100 100" className="globo" role="img" aria-label="mundo">
      <g fill="none" stroke={I} strokeWidth="6" strokeLinecap="round">
        <circle cx="50" cy="50" r="42" />
        <ellipse className="mer m1" cx="50" cy="50" rx="30" ry="42" />
        <ellipse className="mer m2" cx="50" cy="50" rx="30" ry="42" />
        <path d="M8 50 H92 M14 28 H86 M14 72 H86" />
      </g>
    </svg>
  )
}

/** Círculo trazado a mano: se dibuja cuando su contenedor entra en pantalla. */
export function CirculoMano() {
  return (
    <svg viewBox="0 0 200 80" className="circulo-mano" preserveAspectRatio="none" aria-hidden>
      <path
        d="M20 40 C 10 10, 120 2, 170 14 C 205 24, 190 70, 100 74 C 30 78, 2 56, 24 28 C 34 16, 60 8, 90 6"
        fill="none"
        stroke={I}
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength={1}
      />
    </svg>
  )
}

/** Sello circular con texto que rota despacio. */
export function Sello({ texto, claro }: { texto: string; claro?: boolean }) {
  const col = claro ? '#f1f1f1' : I
  return (
    <svg viewBox="0 0 200 200" className="sello" aria-hidden>
      <defs>
        <path
          id={`sello-${texto.length}`}
          d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0"
        />
      </defs>
      <g className="sello-giro">
        <text fill={col} fontSize="18" fontWeight="700">
          <textPath href={`#sello-${texto.length}`} textLength="458" lengthAdjust="spacing">
            {texto}
          </textPath>
        </text>
      </g>
      <path
        transform="translate(70 66) scale(0.6)"
        d={ARCE}
        fill="none"
        stroke={col}
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
