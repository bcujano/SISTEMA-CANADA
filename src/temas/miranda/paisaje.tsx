import { Paralaje } from '../comun/paralaje'

const TINTA = '#1d1d1b'
const HUESO = '#cdc6be'
const CARBON = '#69645f'
const PERGAMINO = '#e2dedb'

/** Cordillera en zigzag determinista (sin azar, para que servidor y navegador dibujen lo mismo). */
function cordillera(semilla: number, picos: number, base: number, alto: number) {
  const pts: string[] = ['0 220']
  for (let i = 0; i <= picos * 2; i++) {
    const x = (i / (picos * 2)) * 1200
    const altura = i % 2 === 0 ? 0.25 + ((i * semilla) % 7) / 20 : 0.7 + ((i * semilla) % 5) / 18
    pts.push(`${x.toFixed(0)} ${(base + altura * alto).toFixed(0)}`)
  }
  pts.push('1200 220')
  return `M${pts.join('L')}Z`
}

/** Borde de cordillera para pasar de un fondo a otro: `color` es la montaña, el resto es el fondo de la otra sección. */
export function Cresta({ color, arriba = false }: { color: string; arriba?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 220"
      preserveAspectRatio="none"
      className={`m-cresta${arriba ? ' m-cresta-arriba' : ''}`}
      aria-hidden
    >
      <path d={cordillera(arriba ? 3 : 5, 9, 40, 150)} fill={color} />
      <path
        d={cordillera(arriba ? 3 : 5, 9, 40, 150)}
        fill="none"
        stroke={arriba ? TINTA : PERGAMINO}
        strokeWidth="1.5"
        opacity="0.6"
      />
    </svg>
  )
}

function Capa({
  semilla,
  base,
  color,
  rayas,
}: {
  semilla: number
  base: number
  color: string
  rayas?: string
}) {
  return (
    <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="m-capa" aria-hidden>
      <path d={cordillera(semilla, 7, base, 110)} fill={color} />
      {rayas && <path d={cordillera(semilla, 7, base, 110)} fill={`url(#${rayas})`} />}
    </svg>
  )
}

/** Escena de tres planos con sol naranja, lago y pinos; cada plano se mueve a distinta velocidad. */
export function Escena() {
  return (
    <div className="m-escena" aria-hidden>
      <svg width="0" height="0" className="m-oculto" aria-hidden>
        <defs>
          <pattern id="m-trama" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M0 6L6 0" stroke={TINTA} strokeWidth="1.2" />
          </pattern>
        </defs>
      </svg>
      <Paralaje velocidad={-0.12} className="m-plano m-plano-sol">
        <svg viewBox="0 0 120 120" className="m-sol-esc" aria-hidden>
          <g stroke="#c03f13" strokeWidth="4">
            {Array.from({ length: 24 }, (_, i) => i).map((i) => (
              <line
                key={`s${i * 15}`}
                x1="60"
                y1="2"
                x2="60"
                y2="16"
                transform={`rotate(${i * 15} 60 60)`}
              />
            ))}
          </g>
          <circle cx="60" cy="60" r="34" fill="#c03f13" />
        </svg>
      </Paralaje>
      <Paralaje velocidad={0.05} className="m-plano">
        <Capa semilla={4} base={30} color={CARBON} />
      </Paralaje>
      <Paralaje velocidad={0.12} className="m-plano">
        <Capa semilla={7} base={70} color={HUESO} rayas="m-trama" />
      </Paralaje>
      <Paralaje velocidad={0.22} className="m-plano m-plano-frente">
        <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="m-capa" aria-hidden>
          <path d="M0 220V150h1200v70z" fill={TINTA} />
          <g stroke={PERGAMINO} strokeWidth="2">
            {Array.from({ length: 6 }, (_, i) => i).map((i) => (
              <line
                key={`l${i}`}
                x1={80 + i * 30}
                x2={420 + i * 40}
                y1={162 + i * 9}
                y2={162 + i * 9}
              />
            ))}
          </g>
          {[120, 220, 330, 840, 940, 1040, 1120].map((x, i) => (
            <path
              key={x}
              d={`M${x} 150l${14 + (i % 3) * 4} ${-70 - (i % 2) * 24}l${14 + (i % 3) * 4} ${70 + (i % 2) * 24}z`}
              fill={TINTA}
            />
          ))}
        </svg>
      </Paralaje>
    </div>
  )
}
