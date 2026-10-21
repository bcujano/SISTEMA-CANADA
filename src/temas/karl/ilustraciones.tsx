import type { CSSProperties } from 'react'

/**
 * Ilustraciones planas del diseño: trazo grueso de tinta, relleno liso, sin sombras ni degradados.
 * Colores del diseño: coral para techos y hojas, grises apagados para muros y montañas, blanco para nubes.
 */
const TINTA = '#333333'
const trazo = { stroke: TINTA, strokeWidth: 3, strokeLinejoin: 'round' as const }

type P = { className?: string; style?: CSSProperties }

/** Hoja de arce estilizada. */
export function Arce({ className, style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path
        d="M50 4 L58 22 L72 16 L68 36 L88 30 L80 48 L96 54 L74 70 L78 80 L56 76 L56 96 L44 96 L44 76 L22 80 L26 70 L4 54 L20 48 L12 30 L32 36 L28 16 L42 22 Z"
        fill="#ef3b2c"
        {...trazo}
      />
    </svg>
  )
}

export function Nube({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 70" className={className} style={style} aria-hidden>
      <path
        d="M22 62 a18 18 0 0 1 4-35 a26 26 0 0 1 50-5 a22 22 0 0 1 20 40 z"
        fill="#ffffff"
        {...trazo}
      />
    </svg>
  )
}

/** Cabaña con techo coral, chimenea y ventana. */
export function Cabana({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 110" className={className} style={style} aria-hidden>
      <rect x="86" y="14" width="14" height="30" fill="#b3b3b3" {...trazo} />
      <rect x="16" y="52" width="88" height="52" fill="#c9c9c9" {...trazo} />
      <path d="M6 56 L60 12 L114 56 Z" fill="#ef3b2c" {...trazo} />
      <rect x="28" y="66" width="22" height="22" fill="#ffffff" {...trazo} />
      <rect x="68" y="70" width="22" height="34" fill="#9a9a9a" {...trazo} />
    </svg>
  )
}

export function Pino({ className, style }: P) {
  return (
    <svg viewBox="0 0 60 100" className={className} style={style} aria-hidden>
      <rect x="26" y="78" width="8" height="18" fill="#9a9a9a" {...trazo} />
      <path d="M30 6 L50 40 H38 L54 66 H6 L22 40 H10 Z" fill="#b3b3b3" {...trazo} />
    </svg>
  )
}

/** Cordillera con cumbres nevadas. */
export function Montanas({ className, style }: P) {
  return (
    <svg
      viewBox="0 0 400 120"
      className={className}
      style={style}
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M0 118 L90 24 L150 80 L220 10 L300 90 L350 50 L400 118 Z"
        fill="#c9c9c9"
        {...trazo}
      />
      <path
        d="M90 24 L72 44 L90 40 L104 48 Z M220 10 L196 40 L220 34 L240 44 Z"
        fill="#ffffff"
        {...trazo}
      />
    </svg>
  )
}

/** Avioncito de papel: el que recorre la página mientras bajas. */
export function Avion({ className, style }: P) {
  return (
    <svg viewBox="0 0 80 60" className={className} style={style} aria-hidden>
      <path d="M4 30 L76 4 L50 56 L38 36 Z" fill="#ffffff" {...trazo} />
      <path d="M76 4 L38 36 L36 52 L50 56" fill="none" {...trazo} />
    </svg>
  )
}
