'use client'

import { useRef, useState } from 'react'

/**
 * Hoja de arce con ojos, brazos y piernas. Parpadea, las pupilas siguen al mouse (variables --mx y --my
 * que pone `Vida`), salta al hacer clic y hace brincar las letras del titular.
 */
export function Mascota({ className = '' }: { className?: string }) {
  const [salto, setSalto] = useState(0)
  const reloj = useRef<ReturnType<typeof setTimeout> | null>(null)
  const saltar = (e: React.MouseEvent<HTMLButtonElement>) => {
    setSalto((s) => s + 1)
    const raiz = e.currentTarget.closest('.papeles')
    raiz?.classList.add('pa-brinca')
    if (reloj.current) clearTimeout(reloj.current)
    reloj.current = setTimeout(() => raiz?.classList.remove('pa-brinca'), 1100)
  }
  return (
    <button
      type="button"
      className={`pa-mascota-b ${className}`}
      onClick={saltar}
      aria-label="Hacer saltar a la hoja de arce"
    >
      <span key={salto} className={`pa-mascota-in${salto ? ' pa-salta' : ''}`}>
        <svg viewBox="0 0 240 320" className="pa-mascota" aria-hidden>
          <g className="pa-pierna pa-pierna-i">
            <path d="M104 236 L98 292" stroke="#000" strokeWidth="3" strokeLinecap="round" />
            <path d="M84 296 Q98 280 116 296 Z" fill="#f9f5f2" stroke="#000" strokeWidth="3" />
          </g>
          <g className="pa-pierna pa-pierna-d">
            <path d="M136 236 L142 292" stroke="#000" strokeWidth="3" strokeLinecap="round" />
            <path d="M124 296 Q142 280 158 296 Z" fill="#f9f5f2" stroke="#000" strokeWidth="3" />
          </g>
          <g className="pa-brazo pa-brazo-i">
            <path d="M70 150 Q22 140 14 92" fill="none" stroke="#000" strokeWidth="3" />
            <circle cx="14" cy="88" r="11" fill="#f9f5f2" stroke="#000" strokeWidth="3" />
          </g>
          <g className="pa-brazo pa-brazo-d">
            <path d="M170 150 Q218 140 226 100" fill="none" stroke="#000" strokeWidth="3" />
            <circle cx="226" cy="96" r="11" fill="#f9f5f2" stroke="#000" strokeWidth="3" />
          </g>
          <path
            fill="#c94245"
            stroke="#000"
            strokeWidth="3"
            strokeLinejoin="round"
            d="M120 8 L138 52 L172 38 L162 88 L210 74 L190 122 L228 138 L172 174 L182 200 L130 190 L130 242 L110 242 L110 190 L58 200 L68 174 L12 138 L50 122 L30 74 L78 88 L68 38 L102 52 Z"
          />
          <path d="M120 70 L120 180" stroke="#000" strokeWidth="3" opacity=".2" />
          <g className="pa-ojos">
            <ellipse
              cx="98"
              cy="118"
              rx="17"
              ry="21"
              fill="#f9f5f2"
              stroke="#000"
              strokeWidth="3"
            />
            <ellipse
              cx="144"
              cy="118"
              rx="17"
              ry="21"
              fill="#f9f5f2"
              stroke="#000"
              strokeWidth="3"
            />
            <circle className="pa-pupila" cx="98" cy="120" r="7" fill="#000" />
            <circle className="pa-pupila" cx="144" cy="120" r="7" fill="#000" />
          </g>
          <path
            className="pa-boca"
            d="M104 162 Q121 178 138 162"
            fill="none"
            stroke="#000"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </button>
  )
}
