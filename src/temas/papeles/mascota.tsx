/** Hoja de arce con ojos y brazos: la mascota. Contornos negros de 3px y tres rellenos planos. */
export function HojaMascota({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 260" className={className} aria-hidden>
      <g className="pa-brazo pa-brazo-i">
        <path
          d="M70 150 Q20 130 14 84"
          fill="none"
          stroke="#000"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="14" cy="80" r="11" fill="#f9f5f2" stroke="#000" strokeWidth="3" />
      </g>
      <g className="pa-brazo pa-brazo-d">
        <path
          d="M170 150 Q220 140 228 100"
          fill="none"
          stroke="#000"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="228" cy="96" r="11" fill="#f9f5f2" stroke="#000" strokeWidth="3" />
      </g>
      <path d="M120 236 L120 262" stroke="#000" strokeWidth="3" strokeLinecap="round" />
      <path
        fill="#c94245"
        stroke="#000"
        strokeWidth="3"
        strokeLinejoin="round"
        d="M120 8 L138 52 L172 38 L162 88 L210 74 L190 122 L228 138 L172 174 L182 200 L130 190 L130 238 L110 238 L110 190 L58 200 L68 174 L12 138 L50 122 L30 74 L78 88 L68 38 L102 52 Z"
      />
      <path
        d="M120 70 L120 180"
        stroke="#000"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".25"
      />
      <g className="pa-ojos">
        <ellipse cx="98" cy="118" rx="17" ry="21" fill="#f9f5f2" stroke="#000" strokeWidth="3" />
        <ellipse cx="144" cy="118" rx="17" ry="21" fill="#f9f5f2" stroke="#000" strokeWidth="3" />
        <circle className="pa-pupila" cx="102" cy="122" r="7" fill="#000" />
        <circle className="pa-pupila" cx="148" cy="122" r="7" fill="#000" />
      </g>
      <path
        d="M104 160 Q121 174 138 160"
        fill="none"
        stroke="#000"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Avioncito de papel pequeño que cruza la portada. */
export function Avion({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden>
      <path
        d="M4 34 L116 4 L84 66 L62 44 Z"
        fill="#f9f5f2"
        stroke="#000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M62 44 L116 4 L56 52 Z"
        fill="#b5c995"
        stroke="#000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}
