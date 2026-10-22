type P = { className?: string }

/** Taza de café plana con vapor que sube en bucle. */
export function Taza({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 120 110" aria-hidden>
      <g className="cf-vapor" fill="none" stroke="#f7d046" strokeWidth="5" strokeLinecap="round">
        <path d="M30 10c-6 8 6 12 0 22" />
        <path d="M52 6c-6 8 6 12 0 22" />
        <path d="M74 10c-6 8 6 12 0 22" />
      </g>
      <path d="M22 40h76v22a30 30 0 0 1-30 30H52a30 30 0 0 1-30-30z" fill="#f7d046" />
      <path
        d="M98 48h6a12 12 0 0 1 0 24h-8"
        fill="none"
        stroke="#d8573f"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <rect x="12" y="98" width="96" height="8" rx="4" fill="#d8573f" />
      <path d="M40 58h40" stroke="#d8573f" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function Granos({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 120 80" aria-hidden>
      <g fill="#d8573f">
        <ellipse cx="35" cy="40" rx="24" ry="16" transform="rotate(-30 35 40)" />
        <ellipse cx="82" cy="38" rx="24" ry="16" transform="rotate(25 82 38)" />
      </g>
      <g fill="none" stroke="#f7d046" strokeWidth="4" strokeLinecap="round">
        <path d="M18 50c14-6 24-18 34-24" />
        <path d="M66 24c10 8 22 20 34 24" />
      </g>
    </svg>
  )
}

export function Arce({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M12 1.5l2.2 4.3 2.5-1-1 5 3.3-2.6.6 2.4 3.4-.5-1.6 3.4 1.6 1-5.2 4.6.7 2.2-5-.9.2 4.1h-1.4l.2-4.1-5 .9.7-2.2L2.2 15l1.6-1-1.6-3.4 3.4.5.6-2.4 3.3 2.6-1-5 2.5 1z" />
    </svg>
  )
}

/** Un solo grano de café, para lluvia de granos. */
export function Grano({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 40 56" aria-hidden>
      <ellipse cx="20" cy="28" rx="17" ry="25" fill="currentColor" />
      <path d="M20 5c-9 12 9 18 0 46" fill="none" stroke="#faf8f0" strokeWidth="4" />
    </svg>
  )
}

/** Montañas en dos planos, para las uniones entre secciones. */
export function Montanas({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 1350 160" preserveAspectRatio="none" aria-hidden>
      <path
        d="M0 160V90l140-70 130 80 110-60 150 90 130-80 140 70 120-60 170 90 140-70 120 60V160z"
        fill="currentColor"
        opacity=".55"
      />
      <path
        d="M0 160v-40l100-50 120 70 140-90 150 100 120-60 160 70 130-80 150 90 130-60 130 50v50z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Ola suave, para pasar de un color de fondo a otro. */
export function Ola({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
      <path
        d="M0 40c120 40 240 40 360 0s240-40 360 0 240 40 360 0 240-40 360 0v40H0z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Mapa estilizado de Canadá con una ruta punteada que se dibuja. */
export function MapaRuta({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 400 260" aria-hidden>
      <path
        d="M30 120l30-40 40 10 20-40 50 10 30-30 60 20 40-10 50 30 30 50-20 30 20 40-40 30-40-20-40 30-50-10-30 30-40-30-40 10-30-40z"
        fill="#f7d046"
        stroke="#2b1a12"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        className="cf-ruta"
        d="M40 190C100 120 160 220 220 150S330 90 360 170"
        fill="none"
        stroke="#d8573f"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="2 14"
      />
      <circle cx="40" cy="190" r="9" fill="#2b1a12" />
      <g transform="translate(340 148)" fill="#d8573f">
        <path d="M12 0l3 6 3-1-1 7 5-4 1 3 4-1-2 5 2 1-7 6 1 3-6-1v6h-2v-6l-6 1 1-3-7-6 2-1-2-5 4 1 1-3 5 4-1-7 3 1z" />
      </g>
    </svg>
  )
}
