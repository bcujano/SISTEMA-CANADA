'use client'

import { useEffect, useRef, useState } from 'react'
import { Revelar } from '../comun/revelar'
import { PASOS } from './datos'

const PUERTAS = [
  'Express Entry',
  'Provincias',
  'Estudio',
  'Trabajo',
  'Francés',
  'Vías poco comunes',
]
const TAREAS = ['Revisar tu ocupación', 'Elegir empleadores', 'Enviar mensajes de contacto']

/** Escena pegajosa: a la izquierda el producto cambia según el paso que va leyendo la persona. */
export function Pasos() {
  const [activo, setActivo] = useState(0)
  const [puertas, setPuertas] = useState<Set<string>>(new Set(['Express Entry']))
  const [hechas, setHechas] = useState<Set<string>>(new Set())
  const refs = useRef<(HTMLLIElement | null)[]>([])
  const fila = useRef<HTMLDivElement>(null)
  const pega = useRef<HTMLDivElement>(null)

  // Escena pegajosa por JS: el contenedor de la página recorta el sticky de CSS.
  useEffect(() => {
    const f = fila.current
    const p = pega.current
    if (!f || !p) return
    let cuadro = 0
    const mover = () => {
      cuadro = 0
      if (window.innerWidth <= 860) {
        p.style.transform = 'none'
        return
      }
      const tope = 90
      const y = Math.max(
        0,
        Math.min(tope - f.getBoundingClientRect().top, f.offsetHeight - p.offsetHeight),
      )
      p.style.transform = `translate3d(0, ${y}px, 0)`
    }
    const alScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(mover)
    }
    mover()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      if (cuadro) cancelAnimationFrame(cuadro)
    }
  }, [])

  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) setActivo(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const el of refs.current) if (el) o.observe(el)
    return () => o.disconnect()
  }, [])

  const alternar = (s: Set<string>, k: string) => {
    const n = new Set(s)
    if (!n.delete(k)) n.add(k)
    return n
  }

  return (
    <section className="pasos-sec" id="pasos">
      <div className="ancho pasos-fila" ref={fila}>
        <div className="pasos-pega" ref={pega}>
          <p className="cap">Cómo funciona</p>
          <h2>Tres pasos, sin perderte</h2>
          <div className="mock glow" aria-live="polite">
            <div className={`mock-p${activo === 0 ? ' on' : ''}`}>
              <p className="cap">Cuenta tu historia</p>
              <label className="campo">
                <span>Ocupación</span>
                <input readOnly placeholder="Por ejemplo, cocinero" tabIndex={-1} />
              </label>
              <label className="campo">
                <span>Años de experiencia</span>
                <input readOnly placeholder="Tus años de experiencia" tabIndex={-1} />
              </label>
              <p className="escribe" aria-hidden>
                Escribiendo<i>.</i>
                <i>.</i>
                <i>.</i>
              </p>
            </div>
            <div className={`mock-p${activo === 1 ? ' on' : ''}`}>
              <p className="cap">Mira tus puertas</p>
              <div className="chips">
                {PUERTAS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`chip${puertas.has(p) ? ' on' : ''}`}
                    aria-pressed={puertas.has(p)}
                    onClick={() => setPuertas((s) => alternar(s, p))}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <p className="nota">
                {puertas.size} de {PUERTAS.length} puertas marcadas para revisar.
              </p>
            </div>
            <div className={`mock-p${activo === 2 ? ' on' : ''}`}>
              <p className="cap">Muévete</p>
              <ul className="tareas">
                {TAREAS.map((t) => (
                  <li key={t}>
                    <label>
                      <input
                        type="checkbox"
                        checked={hechas.has(t)}
                        onChange={() => setHechas((s) => alternar(s, t))}
                      />
                      <span>{t}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <div className="barra" role="img" aria-label="Avance de tareas">
                <i style={{ width: `${(hechas.size / TAREAS.length) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
        <ol className="pasos-lista">
          {PASOS.map((p, i) => (
            <li
              key={p.n}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el
              }}
              className={activo === i ? 'on' : ''}
            >
              <Revelar desde="der">
                <div className="paso-c glow">
                  <span className="paso-n">{p.n}</span>
                  <h3>{p.t}</h3>
                  <p className="nota">{p.d}</p>
                </div>
              </Revelar>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
