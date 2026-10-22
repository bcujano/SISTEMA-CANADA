import type { CSSProperties } from 'react'

/** Silueta de hoja de arce (viewBox 0 0 100 100), dibujada a mano para este diseño. */
export const HOJA_D =
  'M50 3 L57 21 L67 14 L64 37 L84 28 L78 45 L97 47 L80 62 L86 71 L56 66 L56 94 L44 94 L44 66 L14 71 L20 62 L3 47 L22 45 L16 28 L36 37 L33 14 L43 21 Z'

const CAPAS = 9

/**
 * Hoja de arce «3D» falsa: capas apiladas en profundidad (grosor), la de arriba con degradado y luz de borde
 * cálida desde la esquina superior derecha. Gira despacio sobre su eje.
 */
export function Hoja3D({ id }: { id: string }) {
  return (
    <div className="hoja" aria-hidden>
      <div className="hoja-luz" />
      <div className="hoja-giro">
        {Array.from({ length: CAPAS }, (_, i) => {
          const tope = i === CAPAS - 1
          return (
            <svg
              // biome-ignore lint/suspicious/noArrayIndexKey: capas fijas
              key={i}
              className="hoja-capa"
              viewBox="0 0 100 100"
              aria-hidden="true"
              style={{ '--i': i } as CSSProperties}
            >
              {tope && (
                <defs>
                  <linearGradient id={`${id}-c`} x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#e9c79a" />
                    <stop offset="0.35" stopColor="#9a6c42" />
                    <stop offset="1" stopColor="#2b1a0d" />
                  </linearGradient>
                  <linearGradient id={`${id}-r`} x1="1" y1="0" x2="0.2" y2="0.8">
                    <stop offset="0" stopColor="#ffedd7" />
                    <stop offset="0.5" stopColor="#dc9a60" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#ffedd7" stopOpacity="0" />
                  </linearGradient>
                </defs>
              )}
              <path
                d={HOJA_D}
                fill={tope ? `url(#${id}-c)` : `hsl(25 45% ${8 + i * 2}%)`}
                stroke={tope ? `url(#${id}-r)` : 'none'}
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              {tope && (
                <path
                  d="M50 12 L50 90 M50 55 L24 40 M50 55 L76 40 M50 66 L22 62 M50 66 L78 62"
                  stroke="#ffedd7"
                  strokeOpacity="0.16"
                  strokeWidth="0.6"
                  fill="none"
                />
              )}
            </svg>
          )
        })}
      </div>
    </div>
  )
}
