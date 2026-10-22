import type { ReactNode } from 'react'

/** Asterisco/destello cobalto con trazo irregular. */
export function Destello({ className = '', tam = 40 }: { className?: string; tam?: number }) {
  return (
    <svg
      className={`atl-destello ${className}`}
      width={tam}
      height={tam}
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

export const HOJA =
  'M50 4 58 22 68 16 65 38 84 32 78 48 92 52 76 66 80 76 58 72 58 94H42V72L20 76 24 66 8 52 22 48 16 32 35 38 32 16 42 22Z'

/** Hoja de arce propia, trazada solo con línea. */
export function Arce({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden>
      <path d={HOJA} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}

export function Chevron() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
      <path d="M1.5 3.5 5 7l3.5-3.5" stroke="#d8eaff" strokeWidth="1.2" />
    </svg>
  )
}

/** Cordillera de puntos: tres cadenas de montañas hechas con círculos pequeños. */
export function Cordillera({ className = '' }: { className?: string }) {
  const puntos: { x: number; y: number; k: number }[] = []
  for (let c = 0; c < 3; c++) {
    for (let i = 0; i <= 60; i++) {
      const x = i * 20
      const y =
        150 -
        c * 22 -
        Math.abs(Math.sin(i * 0.37 + c * 1.7)) * (60 + c * 18) -
        Math.abs(Math.sin(i * 0.11 + c)) * 40
      puntos.push({ x, y, k: c })
    }
  }
  return (
    <svg className={className} viewBox="0 0 1200 170" preserveAspectRatio="none" aria-hidden>
      {puntos.map((p) => (
        <circle
          key={`${p.k}-${p.x}`}
          cx={p.x}
          cy={p.y}
          r={1.2 + p.k * 0.5}
          fill="#1f58f2"
          opacity={0.35 + p.k * 0.25}
        />
      ))}
    </svg>
  )
}

/** Retratos abstractos para los pasos: un horizonte distinto en cada círculo. */
export function Retrato({ n }: { n: 1 | 2 | 3 }) {
  return (
    <svg className="atl-retrato" viewBox="0 0 200 200" fill="none" aria-hidden>
      <circle cx="100" cy="100" r="99" stroke="currentColor" strokeOpacity=".25" />
      {n === 1 && (
        <>
          <circle cx="100" cy="78" r="26" stroke="#d8eaff" />
          <path d="M44 176c4-44 28-62 56-62s52 18 56 62" stroke="#d8eaff" />
          <path d="M100 20v18M168 100h-18M32 100h18" stroke="#1f58f2" />
        </>
      )}
      {n === 2 && (
        <>
          <path d="M20 150 70 84l24 36 30-52 56 82Z" stroke="#d8eaff" strokeLinejoin="round" />
          <circle cx="146" cy="52" r="10" stroke="#1f58f2" />
          <path d="M20 168h160" stroke="#d8eaff" strokeOpacity=".4" />
        </>
      )}
      {n === 3 && (
        <>
          <path d="M30 150c30-70 80-10 100-60s30-30 40-30" stroke="#d8eaff" strokeDasharray="3 6" />
          <g transform="translate(150 40) scale(.28)">
            <path d={HOJA} stroke="#1f58f2" strokeWidth="5" />
          </g>
          <circle cx="30" cy="150" r="5" stroke="#d8eaff" />
        </>
      )}
    </svg>
  )
}
