'use client'

import { useState } from 'react'
import { MARCA } from '@/lib/marca'
import { Revelar } from '../comun/revelar'
import { Arce } from './arce'

const MUESTRAS = [
  ['#663af3', 'Violeta'],
  ['#3b82f6', 'Cielo'],
  ['#e5384c', 'Arce'],
  ['#10b981', 'Esmeralda'],
  ['#f59e0b', 'Ámbar'],
] as const

/** Personalizador: el color y el radio cambian de verdad la tarjeta de ejemplo. */
export function Personaliza() {
  const [color, setColor] = useState<string>(MUESTRAS[0][0])
  const [radio, setRadio] = useState(16)
  return (
    <section className="seccion" id="personaliza">
      <Revelar>
        <h2 className="h-sec">Tu tablero, a tu manera</h2>
        <p className="medio centro">Elige color y esquinas: la tarjeta cambia al instante.</p>
      </Revelar>
      <Revelar desde="zoom" className="pers">
        <div className="panel cristal">
          <p className="mono-s">Color</p>
          <ul className="muestras">
            {MUESTRAS.map(([c, n]) => (
              <li key={c}>
                <button
                  type="button"
                  className={c === color ? 'sel' : ''}
                  onClick={() => setColor(c)}
                  aria-pressed={c === color}
                  aria-label={n}
                  style={{ background: c }}
                />
              </li>
            ))}
          </ul>
          <p className="mono-s">Radio</p>
          <input
            type="range"
            min={0}
            max={28}
            value={radio}
            onChange={(e) => setRadio(Number(e.target.value))}
            aria-label="Radio de esquinas"
          />
          <pre className="codigo">{`--acento: ${color};\n--radio: ${radio}px;`}</pre>
        </div>
        <div className="demo-zona">
          <form
            className="demo cristal"
            style={{ '--ac': color, '--rd': `${radio}px` } as React.CSSProperties}
            onSubmit={(e) => e.preventDefault()}
          >
            <Arce className="demo-logo" />
            <h3 className="g-t">Entra a {MARCA}</h3>
            <p className="ayuda">Tu ruta te espera donde la dejaste.</p>
            <label className="campo">
              <span>Correo</span>
              <input type="text" placeholder="tu@correo.com" />
            </label>
            <button type="button" className="demo-btn">
              Continuar
            </button>
            <p className="demo-o">o continúa con</p>
            <div className="demo-soc">
              <i />
              <i />
              <i />
            </div>
          </form>
        </div>
      </Revelar>
    </section>
  )
}
