'use client'

import { useState } from 'react'

const SUITE = [
  {
    t: 'Puntaje',
    h: 'Tu puntaje con la cuenta oficial',
    d: 'La calculadora completa de Express Entry, con cada punto explicado y la cuenta a la vista. Sin cifras inventadas.',
  },
  {
    t: 'Puertas',
    h: 'El mapa de caminos para tu perfil',
    d: 'Express Entry, provincias, estudio, trabajo, francés y vías poco comunes, cada una con su regla oficial y su fecha de verificación.',
  },
  {
    t: 'Empleadores',
    h: 'Quién ya contrató del extranjero',
    d: 'Un buscador de empleadores con permiso para contratar desde afuera, por ocupación y provincia, y mensajes de contacto listos.',
  },
  {
    t: 'Tablero',
    h: 'Tu lista de seguimiento por etapas',
    d: 'Tareas ordenadas desde cero hasta aterrizar, para que siempre sepas qué hacer primero.',
  },
]

/** Cuatro pestañas iguales; la activa va en lila. */
export function Pestanas() {
  const [i, setI] = useState(0)
  const actual = SUITE[i] ?? SUITE[0]
  return (
    <div>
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
          </button>
        ))}
      </div>
      <div className="s-panel" role="tabpanel" id="s-panel" aria-labelledby={`s-tab-${i}`}>
        <h3 className="s-h3">{actual?.h}</h3>
        <p>{actual?.d}</p>
      </div>
    </div>
  )
}
