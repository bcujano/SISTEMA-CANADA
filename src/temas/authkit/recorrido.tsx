'use client'

import { useEffect, useRef, useState } from 'react'
import { PASOS } from './datos'
import { Eyebrow } from './heroe'
import { VIAS } from './iconos'

function Panel({ n }: { n: number }) {
  if (n === 0)
    return (
      <div className="pn">
        <p className="mono-s">Tu historia</p>
        {['País de origen', 'Ocupación', 'Idioma'].map((x, i) => (
          <div key={x} className="pn-campo" style={{ '--i': i } as React.CSSProperties}>
            <span>{x}</span>
            <i />
          </div>
        ))}
        <div className="pn-btn">Guardar y seguir</div>
      </div>
    )
  if (n === 1)
    return (
      <div className="pn">
        <p className="mono-s">Tus puertas</p>
        <ul className="pn-puertas">
          {VIAS.map((v, i) => (
            <li key={v.t} style={{ '--i': i } as React.CSSProperties}>
              {v.i}
              <small>{v.t}</small>
            </li>
          ))}
        </ul>
      </div>
    )
  return (
    <div className="pn">
      <p className="mono-s">Tu tablero</p>
      {['Revisar mi estrategia', 'Elegir empleadores', 'Preparar documentos'].map((x, i) => (
        <div key={x} className="pn-tarea" style={{ '--i': i } as React.CSSProperties}>
          <b>✓</b>
          <span>{x}</span>
        </div>
      ))}
      <div className="pn-barra">
        <i />
      </div>
    </div>
  )
}

/** Escena pegajosa: el panel de la izquierda cambia según el paso que se lee a la derecha. */
export function Recorrido() {
  const [act, setAct] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const fijo = useRef<HTMLDivElement>(null)
  const escena = useRef<HTMLDivElement>(null)
  // Pegajoso por JS: funciona aunque un contenedor padre recorte el desbordamiento.
  useEffect(() => {
    const f = fijo.current
    const e = escena.current
    if (!f || !e || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cuadro = 0
    const mover = () => {
      cuadro = 0
      const hueco = f.offsetHeight - e.offsetHeight
      const d = Math.max(0, Math.min(hueco, 110 - f.getBoundingClientRect().top))
      e.style.transform = `translate3d(0, ${d.toFixed(1)}px, 0)`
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
          if (e.isIntersecting) setAct(Number((e.target as HTMLElement).dataset.n))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const r of refs.current) if (r) o.observe(r)
    return () => o.disconnect()
  }, [])
  return (
    <section className="seccion recorrido" id="como">
      <Eyebrow>Cómo funciona</Eyebrow>
      <h2 className="h-sec">Tres pasos, un solo viaje</h2>
      <div className="rec-malla">
        <div className="rec-fijo" ref={fijo}>
          <div className="cristal rec-escena" ref={escena}>
            <div className="rec-pts" aria-hidden>
              {PASOS.map((p, i) => (
                <i key={p.n} className={i === act ? 'on' : ''} />
              ))}
            </div>
            {PASOS.map((p, i) => (
              <div key={p.n} className={`rec-panel${i === act ? ' on' : ''}`}>
                <Panel n={i} />
              </div>
            ))}
          </div>
        </div>
        <div className="rec-pasos">
          {PASOS.map((p, i) => (
            <div
              key={p.n}
              ref={(el) => {
                refs.current[i] = el
              }}
              data-n={i}
              className={`rec-paso${i === act ? ' on' : ''}`}
            >
              <span className="rec-num">{p.n}</span>
              <h3 className="h-med">{p.t}</h3>
              <p className="medio">{p.d}</p>
              <div className="cristal rec-movil">
                <Panel n={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
