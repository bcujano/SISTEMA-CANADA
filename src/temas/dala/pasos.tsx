'use client'

import { useEffect, useRef, useState } from 'react'
import { Revelar } from '../comun/revelar'

const COLORES: string[] = ['#8052ff', '#ffb829', '#15846e', '#e0409a', '#3d7bff']
const N = 140

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

function azar(semilla: number) {
  let s = semilla
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

/** Tres formaciones del mismo racimo de triángulos: anillo (historia), abanico de puertas y camino. */
const FORMAS: { x: number; y: number; g: number }[][] = (() => {
  const r = azar(5)
  const mk = (f: (i: number, u: number) => [number, number]) =>
    Array.from({ length: N }, (_, i) => {
      const [x, y] = f(i, i / N)
      return {
        x: Math.round(x * 100) / 100,
        y: Math.round(y * 100) / 100,
        g: Math.round(r() * 360),
      }
    })
  return [
    mk((_, u) => {
      const a = u * Math.PI * 2
      const rad = 36 + r() * 9
      return [50 + Math.cos(a) * rad, 50 + Math.sin(a) * rad]
    }),
    mk((i) => {
      const a = (i % 10) * (Math.PI / 9) + Math.PI
      const rad = 8 + (Math.floor(i / 10) + r()) * 3
      return [50 + Math.cos(a) * rad, 78 + Math.sin(a) * rad]
    }),
    mk((_, u) => [
      6 + u * 88 + (r() - 0.5) * 6,
      50 + Math.sin(u * Math.PI * 2.4) * 26 + (r() - 0.5) * 8,
    ]),
  ]
})()
const PUNTOS = Array.from({ length: N }, (_, i) => {
  const s = 2.2 + ((i * 37) % 10) / 3.2
  return `0,${-s} ${s * 0.87},${s * 0.5} ${-s * 0.87},${s * 0.5}`
})

function Racimo({
  forma,
  clase,
}: {
  forma: { x: number; y: number; g: number }[]
  clase?: string
}) {
  return (
    <svg className={clase} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {forma.map((p, i) => (
        <polygon
          // biome-ignore lint/suspicious/noArrayIndexKey: posiciones fijas
          key={i}
          points={PUNTOS[i]}
          style={{
            transform: `translate(${p.x}px, ${p.y}px) rotate(${p.g}deg)`,
            transitionDelay: `${(i % 28) * 22}ms`,
          }}
          fill="none"
          stroke={COLORES[i % COLORES.length]}
          strokeWidth="0.4"
        />
      ))}
    </svg>
  )
}

export function Pasos() {
  const [paso, setPaso] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) setPaso(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const el of refs.current) if (el) o.observe(el)
    return () => o.disconnect()
  }, [])
  const forma = FORMAS[paso] ?? FORMAS[0] ?? []
  return (
    <section className="da-pasos" id="como">
      <div className="da-pasos-visual">
        <p className="da-etq da-pasos-cuenta">Paso {PASOS[paso]?.n} / 03</p>
        <Racimo forma={forma} />
      </div>
      <ol className="da-pasos-lista">
        {PASOS.map((p, i) => (
          <li
            key={p.n}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            className={i === paso ? 'da-activo' : ''}
          >
            <Revelar>
              <Racimo forma={FORMAS[i] ?? []} clase="da-pasos-mini" />
              <p className="da-etq">Paso {p.n}</p>
              <h2 className="da-h2">{p.t}</h2>
              <p className="da-cuerpo">{p.d}</p>
            </Revelar>
          </li>
        ))}
      </ol>
    </section>
  )
}
