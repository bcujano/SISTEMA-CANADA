/** Hoja de arce propia, de once puntas, para marca y cierre. */
export function Arce({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden>
      <path d="M50 4l7 17 9-5-3 24 14-10-2 14 14-3-7 12 9 4-22 14 2 8-18-3V96h-6V73l-18 3 2-8-22-14 9-4-7-12 14 3-2-14 14 10-3-24 9 5z" />
    </svg>
  )
}

/** Icono de montaña para la marca de la navegación. */
export function Montana({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M2 27L12 8l5 9 3-5 10 15z" />
    </svg>
  )
}

/** Bloque firma: degradado violeta a ember con trama de puntos que se llena hacia arriba a la derecha. */
export function Halftone({ className }: { className?: string }) {
  return (
    <div className={`c-halftone ${className ?? ''}`} aria-hidden>
      <span className="c-ht-puntos" />
      <span className="c-ht-sol" />
    </div>
  )
}
