export const CONTORNO =
  'M50 3 59 22 70 15 66 39 86 32 79 49 95 54 77 68 82 79 58 74 58 97H42V74L18 79 23 68 5 54 21 49 14 32 34 39 30 15 41 22Z'

/**
 * Hoja de arce rellena con un degradado de textura rojiza y magenta: el único color de la
 * página. La textura es ruido fractal recortado a la forma de la hoja. `uid` evita ids repetidos.
 */
export function HojaTextura({ className = '', uid = 'a' }: { className?: string; uid?: string }) {
  const k = (n: string) => `${uid}-${n}`
  const u = (n: string) => `url(#${k(n)})`
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden>
      <defs>
        <clipPath id={k('hoja')}>
          <path d={CONTORNO} />
        </clipPath>
        <linearGradient id={k('base')} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#d4163c" />
          <stop offset="0.5" stopColor="#8e0f3a" />
          <stop offset="1" stopColor="#4a0a2e" />
        </linearGradient>
        <radialGradient id={k('luz')} cx="0.35" cy="0.3" r="0.6">
          <stop offset="0" stopColor="#ff5a4d" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ff5a4d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={k('mag')} cx="0.75" cy="0.7" r="0.55">
          <stop offset="0" stopColor="#b01c7a" stopOpacity="0.8" />
          <stop offset="1" stopColor="#b01c7a" stopOpacity="0" />
        </radialGradient>
        <filter id={k('grano')} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0" intercept="0.5" />
          </feComponentTransfer>
        </filter>
        <filter id={k('vena')} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="4" seed="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <g clipPath={u('hoja')}>
        <rect width="100" height="100" fill={u('base')} />
        <rect width="100" height="100" fill={u('luz')} />
        <rect width="100" height="100" fill={u('mag')} />
        <rect
          width="100"
          height="100"
          filter={u('vena')}
          opacity="0.35"
          style={{ mixBlendMode: 'soft-light' }}
        />
        <rect
          width="100"
          height="100"
          filter={u('grano')}
          opacity="0.3"
          style={{ mixBlendMode: 'overlay' }}
        />
      </g>
    </svg>
  )
}

/** Hoja de arce de línea, para el pie y los adornos. */
export function HojaLinea({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden>
      <path d={CONTORNO} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}
