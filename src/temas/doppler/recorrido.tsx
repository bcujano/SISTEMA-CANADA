'use client'

import { useEffect, useRef, useState } from 'react'
import { Arce } from './ilustraciones'

const PASOS = [
  {
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con la regla oficial y su fecha.',
  },
  {
    t: 'Muévete',
    d: 'Tu estrategia, una lista de seguimiento y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

const PUERTAS = ['Express Entry', 'Provincias', 'Estudio', 'Trabajo']

function Escena({ activo }: { activo: number }) {
  return (
    <svg viewBox="0 0 400 300" className="dp-esc" role="img" aria-label="Los tres pasos del camino">
      <title>Los tres pasos del camino</title>
      <g className={`dp-capa ${activo === 0 ? 'on' : ''}`}>
        <circle cx="90" cy="90" r="34" fill="#55505b" />
        <circle cx="90" cy="80" r="12" fill="#b997ff" />
        <path d="M68 112c4-16 40-16 44 0" fill="#b997ff" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="150" y={64 + i * 24} width="200" height="12" rx="6" fill="#3d3646" />
            <rect
              x="150"
              y={64 + i * 24}
              width={[170, 120, 150, 90][i]}
              height="12"
              rx="6"
              fill={i % 2 ? '#ff5632' : '#b997ff'}
              className="dp-llena"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          </g>
        ))}
        {['Edad', 'Estudios', 'Idiomas', 'Trabajo'].map((x, i) => (
          <g key={x}>
            <rect
              x={40 + i * 86}
              y="200"
              width="76"
              height="30"
              rx="15"
              fill="none"
              stroke="#b997ff"
              strokeOpacity="0.55"
            />
            <text x={78 + i * 86} y="220" textAnchor="middle" fill="#d0c9c4" fontSize="12">
              {x}
            </text>
          </g>
        ))}
      </g>
      <g className={`dp-capa ${activo === 1 ? 'on' : ''}`}>
        {PUERTAS.map((p, i) => (
          <g
            key={p}
            transform={`translate(${28 + i * 90} 60)`}
            className={i === 1 ? 'dp-abre' : ''}
          >
            <path
              d="M0 160V50a35 35 0 0 1 70 0v110z"
              fill="#2d2734"
              stroke="#b997ff"
              strokeOpacity="0.6"
              strokeWidth="2"
            />
            <path className="dp-luz" d="M10 160V52a25 25 0 0 1 50 0v108z" fill="url(#dp-luz)" />
            <circle cx="56" cy="104" r="3" fill="#00f575" />
            <text x="35" y="190" textAnchor="middle" fill="#d0c9c4" fontSize="11">
              {p}
            </text>
          </g>
        ))}
        <defs>
          <linearGradient id="dp-luz" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff9efa" />
            <stop offset="1" stopColor="#6b13f5" />
          </linearGradient>
        </defs>
      </g>
      <g className={`dp-capa ${activo === 2 ? 'on' : ''}`}>
        <path d="M0 260 70 170 120 220 190 120 250 210 300 160 400 260Z" fill="#3d3646" />
        <path d="M0 280 90 220 170 262 260 200 400 276V300H0Z" fill="#2d2734" />
        <path
          id="dp-ruta"
          d="M40 262C100 200 130 250 190 190S260 130 330 90"
          fill="none"
          stroke="#b997ff"
          strokeWidth="3"
          strokeDasharray="6 8"
          strokeLinecap="round"
          className="dp-traza"
        />
        <circle r="7" fill="#00f575" className="dp-viaja" />
        <g transform="translate(318 50)" fill="#ff5632">
          <path
            transform="scale(0.34)"
            d="M50 2 61 22 68 15 67 40 76 35 73 45 94 31 88 58 97 61 77 77 81 86 55 80 55 98 45 98 45 80 19 86 23 77 3 61 12 58 6 31 27 45 24 35 33 40 32 15 39 22Z"
          />
        </g>
      </g>
    </svg>
  )
}

/** Escena pegajosa: la ilustración de la izquierda cambia según el paso que cruza el centro de la pantalla. */
export function Recorrido() {
  const [activo, setActivo] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])
  const seccion = useRef<HTMLElement>(null)
  const pega = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) setActivo(Number((e.target as HTMLElement).dataset.paso))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const el of refs.current) if (el) o.observe(el)
    return () => o.disconnect()
  }, [])
  // El contenedor de la página recorta el desbordamiento y `sticky` no funciona: se fija a mano.
  useEffect(() => {
    const sec = seccion.current
    const el = pega.current
    if (!sec || !el) return
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const cab = document.querySelector<HTMLElement>('.dp-cab')
      const tope = (cab?.offsetHeight ?? 0) + 8
      const r = sec.getBoundingClientRect()
      const max = Math.max(0, r.height - el.offsetHeight)
      const y = Math.min(max, Math.max(0, tope - r.top))
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
    }
    const alScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      if (cuadro) cancelAnimationFrame(cuadro)
    }
  }, [])
  return (
    <section className="dp-rec" id="camino" ref={seccion}>
      <div className="dp-rec-in">
        <div className="dp-rec-pega" ref={pega}>
          <p className="dp-etq">Tres pasos</p>
          <h2 className="dp-h2">
            De la duda a un plan, <span className="dp-grad">paso a paso</span>
          </h2>
          <div className="dp-vitrina">
            <span className="dp-brillo" aria-hidden />
            <Escena activo={activo} />
            <div className="dp-progreso" aria-hidden>
              {PASOS.map((p, i) => (
                <i key={p.t} className={i <= activo ? 'on' : ''} />
              ))}
            </div>
          </div>
        </div>
        <ol className="dp-pasos">
          {PASOS.map((p, i) => (
            <li
              key={p.t}
              ref={(el) => {
                refs.current[i] = el
              }}
              data-paso={i}
              className={i === activo ? 'on' : ''}
            >
              <span className="dp-n">0{i + 1}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              {i === 2 && <Arce className="dp-n-hoja" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
