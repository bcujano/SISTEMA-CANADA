/** Todo en cinco neutros: tinta #121212, blanco, #f1f1f1, #e1e1e1 y #c5c5c5. */
const I = '#121212'
const VALLAS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]

/** Paisaje del héroe: montañas, vallas, carteles y una hoja de arce, en línea y planos grises. */
export function Paisaje() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="paisaje"
      role="img"
      aria-label="Montañas, una valla con carteles y una hoja de arce"
    >
      <rect width="1600" height="900" fill="#e1e1e1" />
      <circle cx="1230" cy="250" r="90" fill="#f1f1f1" />
      <path
        d="M0 640 L260 330 L430 500 L640 260 L900 560 L1080 400 L1340 620 L1600 420 V900 H0Z"
        fill="#c5c5c5"
      />
      <path
        d="M0 720 L220 520 L400 650 L700 430 L980 700 L1250 520 L1600 740 V900 H0Z"
        fill="#f1f1f1"
        stroke={I}
        strokeWidth="3"
      />
      <path
        d="M640 260 l60 80 -40 -20 -30 60 -30 -70 -40 30Z"
        fill="#fff"
        stroke={I}
        strokeWidth="3"
      />
      <g stroke={I} strokeWidth="4" fill="none">
        <path d="M0 800 H1600 M0 840 H1600" />
        {VALLAS.map((i) => (
          <path key={i} d={`M${i * 100 + 20} 770 V870`} />
        ))}
      </g>
      <g stroke={I} strokeWidth="4" fill="#fff">
        <path d="M300 800 V620 M308 800 V620" fill="none" />
        <rect x="230" y="560" width="190" height="80" rx="8" />
        <path d="M250 590 H400 M250 612 H360" fill="none" strokeWidth="3" />
        <path d="M1180 800 V640 M1188 800 V640" fill="none" />
        <rect x="1100" y="590" width="170" height="70" rx="8" />
        <path d="M1120 620 H1250 M1120 640 H1210" fill="none" strokeWidth="3" />
      </g>
      <g
        transform="translate(720 470) scale(2.4)"
        fill="#fff"
        stroke={I}
        strokeWidth="3"
        strokeLinejoin="round"
      >
        <path d="M35 0 L41 14 L53 10 L49 26 L65 22 L57 38 L69 44 L51 56 L55 66 L39 62 L39 90 L31 90 L31 62 L15 66 L19 56 L1 44 L13 38 L5 22 L21 26 L17 10 L29 14 Z" />
      </g>
    </svg>
  )
}

/** Estrella de cuatro puntas de 20 px. */
export function Destello() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden>
      <path d="M10 0 C11 6 14 9 20 10 C14 11 11 14 10 20 C9 14 6 11 0 10 C6 9 9 6 10 0Z" fill={I} />
    </svg>
  )
}

export function DivisorDestellos() {
  return (
    <div className="destellos" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Destello key={i} />
      ))}
    </div>
  )
}

/** Globo terráqueo de línea: ocupa el lugar de una palabra del manifiesto. */
export function Globo() {
  return (
    <svg viewBox="0 0 100 100" className="globo" role="img" aria-label="mundo">
      <g fill="none" stroke={I} strokeWidth="6" strokeLinecap="round">
        <circle cx="50" cy="50" r="42" />
        <ellipse cx="50" cy="50" rx="18" ry="42" />
        <path d="M8 50 H92 M14 28 H86 M14 72 H86" />
      </g>
    </svg>
  )
}

/** Círculo trazado a mano alrededor de una palabra. */
export function CirculoMano() {
  return (
    <svg viewBox="0 0 200 80" className="circulo-mano" preserveAspectRatio="none" aria-hidden>
      <path
        d="M20 40 C 10 10, 120 2, 170 14 C 205 24, 190 70, 100 74 C 30 78, 2 56, 24 28 C 34 16, 60 8, 90 6"
        fill="none"
        stroke={I}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
