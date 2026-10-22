'use client'

import { type CSSProperties, useEffect, useState } from 'react'

const SUITE = [
  {
    t: 'Puntaje',
    h: 'Tu puntaje con la cuenta oficial',
    d: 'La calculadora completa de Express Entry, con cada punto explicado y la cuenta a la vista. Sin cifras inventadas.',
    filas: ['Edad', 'Idioma', 'Estudios', 'Experiencia'],
  },
  {
    t: 'Puertas',
    h: 'El mapa de caminos para tu perfil',
    d: 'Express Entry, provincias, estudio, trabajo, francés y vías poco comunes, cada una con su regla oficial y su fecha de verificación.',
    filas: ['Express Entry', 'Provincias', 'Estudio', 'Trabajo'],
  },
  {
    t: 'Empleadores',
    h: 'Quién ya contrató del extranjero',
    d: 'Un buscador de empleadores con permiso para contratar desde afuera, por ocupación y provincia, y mensajes de contacto listos.',
    filas: ['Ontario', 'Alberta', 'Columbia Británica', 'Quebec'],
  },
  {
    t: 'Tablero',
    h: 'Tu lista de seguimiento por etapas',
    d: 'Tareas ordenadas desde cero hasta aterrizar, para que siempre sepas qué hacer primero.',
    filas: ['Idioma', 'Credenciales', 'Contactos', 'Aterrizaje'],
  },
]
const ANCHOS = [86, 62, 74, 48]
const PERIODO = 6500

/** Pestañas que avanzan solas con una barra de progreso; se detienen al pasar el mouse o con el teclado. */
export function Pestanas() {
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  const [auto, setAuto] = useState(false)

  useEffect(() => {
    setAuto(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])
  // biome-ignore lint/correctness/useExhaustiveDependencies: `i` reinicia el temporizador al cambiar de pestaña
  useEffect(() => {
    if (!auto || pausa) return
    const id = setTimeout(() => setI((x) => (x + 1) % SUITE.length), PERIODO)
    return () => clearTimeout(id)
  }, [auto, pausa, i])

  const actual = SUITE[i] ?? SUITE[0]
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: solo pausa el avance automático al pasar el mouse
    <div
      className="s-suite"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onFocus={() => setPausa(true)}
      onBlur={() => setPausa(false)}
    >
      <div className="s-tabs" role="tablist" aria-label="Herramientas">
        {SUITE.map((x, k) => (
          <button
            key={x.t}
            type="button"
            role="tab"
            id={`s-tab-${k}`}
            aria-selected={k === i}
            aria-controls="s-panel"
            className="s-tab"
            onClick={() => setI(k)}
          >
            {x.t}
            {k === i && auto && !pausa && (
              <span className="s-tab-prog" style={{ animationDuration: `${PERIODO}ms` }} />
            )}
          </button>
        ))}
      </div>
      <div className="s-panel" role="tabpanel" id="s-panel" aria-labelledby={`s-tab-${i}`} key={i}>
        <div className="s-panel-texto">
          <h3 className="s-h3">{actual?.h}</h3>
          <p>{actual?.d}</p>
        </div>
        <div className="s-ventana s-ventana-suite" aria-hidden="true">
          <p className="s-mini">{actual?.t} · ejemplo ilustrativo</p>
          {actual?.filas.map((f, k) => (
            <div key={f} className="s-campo" style={{ '--i': k } as CSSProperties}>
              <span>{f}</span>
              <span className="s-barra">
                <b style={{ '--w': `${ANCHOS[k]}%` } as CSSProperties} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
