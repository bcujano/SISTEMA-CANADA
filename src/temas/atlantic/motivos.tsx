import type { ReactNode } from 'react'

/** Asterisco/destello cobalto de 40 px con trazo irregular, a la izquierda de los titulares. */
export function Destello({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`atl-destello ${className}`}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      stroke="#1f58f2"
      strokeLinecap="round"
      aria-hidden
    >
      <path
        d="M20 2.5 21.2 18.4 34.6 8.1 22.9 20.6 37.6 22.4 21.3 22.6 26.8 37.5 19.4 23.3 9.2 35.2 17.9 21.4 2.6 17.6 18.2 19.1 12.3 5.1 19.8 17.6Z"
        strokeWidth="1.6"
      />
    </svg>
  )
}

/** Marco «visor»: borde de 1 px y esquinas con puntos azules. */
export function Visor({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`atl-visor ${className}`}>
      <i className="atl-punto atl-p1" aria-hidden />
      <i className="atl-punto atl-p2" aria-hidden />
      <i className="atl-punto atl-p3" aria-hidden />
      <i className="atl-punto atl-p4" aria-hidden />
      {children}
    </div>
  )
}

/** Hoja de arce propia, trazada solo con línea. */
export function Arce({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden>
      <path
        d="M50 4 58 22 68 16 65 38 84 32 78 48 92 52 76 66 80 76 58 72 58 94H42V72L20 76 24 66 8 52 22 48 16 32 35 38 32 16 42 22Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}
