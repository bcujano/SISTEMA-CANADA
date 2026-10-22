'use client'

import { useState } from 'react'
import { fechaLarga } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import type { DatosLanding } from '../tipos'
import { Arce } from './arce'

const LATERAL = ['Resumen', 'Mi puntaje', 'Caminos', 'Empleadores', 'Tareas', 'Asistente']
const VISTAS = ['Resumen', 'Rondas', 'Avisos'] as const
type Vista = (typeof VISTAS)[number]

/** La ventana del producto en el héroe: lateral, pestañas que cambian, interruptores y gráfica. */
export function Ventana({ datos }: { datos: DatosLanding }) {
  const [vista, setVista] = useState<Vista>('Resumen')
  const [lat, setLat] = useState(0)
  const [aviso, setAviso] = useState(true)
  const [lupa, setLupa] = useState(false)
  const [compacto, setCompacto] = useState(false)
  const { cifras, rondas } = datos
  const mayor = Math.max(1, ...rondas.map((r) => r.corte))

  return (
    <div className={`ventana glow${compacto ? ' compacto' : ''}`}>
      <div className="vt-barra" aria-hidden>
        <i />
        <i />
        <i />
        <span>ruta-canada / tablero</span>
      </div>
      <div className="vt-cuerpo">
        <aside className="vt-lat">
          <p className="marca-lat">
            <Arce className="arce-sm" /> Tablero
          </p>
          <ul>
            {LATERAL.map((x, i) => (
              <li key={x}>
                <button
                  type="button"
                  className={lat === i ? 'activo' : ''}
                  aria-pressed={lat === i}
                  onClick={() => setLat(i)}
                >
                  {x}
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <div className="vt-main">
          <div className="vt-cab">
            <div className="tabs" role="tablist" aria-label="Vistas del tablero">
              {VISTAS.map((v) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={vista === v}
                  className={vista === v ? 'on' : ''}
                  onClick={() => setVista(v)}
                >
                  {v}
                </button>
              ))}
            </div>
            <label className="sw">
              <input
                type="checkbox"
                role="switch"
                aria-checked={compacto}
                checked={compacto}
                onChange={(e) => setCompacto(e.target.checked)}
              />
              <i />
              <span>Compacto</span>
            </label>
          </div>

          <div className="vt-panel" role="tabpanel" key={vista}>
            {vista === 'Resumen' && (
              <div className="stats">
                <Stat e="Rondas registradas" v={datos.rondasTotal} n="rondas de Express Entry" />
                <Stat e="Empleadores" v={cifras.empleadores} n="con permiso para contratar" />
                <Stat
                  e="Avisos de empleo"
                  v={cifras.avisos}
                  n={`leídos en ${cifras.meses} meses`}
                />
              </div>
            )}
            {vista === 'Rondas' && (
              <div className="grafica" role="img" aria-label="Cortes de las últimas rondas">
                {rondas.length === 0 && <p className="nota">Sin rondas para mostrar ahora.</p>}
                {rondas.map((r, i) => (
                  <div
                    key={r.etiqueta}
                    className="col-g"
                    style={{ '--i': i } as React.CSSProperties}
                  >
                    <b>{r.corte}</b>
                    <i style={{ height: `${Math.max(18, (r.corte / mayor) * 100)}%` }} />
                    <span>{categoriaEnEspanol(r.categoria)}</span>
                    <small>{fechaLarga(r.fecha)}</small>
                  </div>
                ))}
              </div>
            )}
            {vista === 'Avisos' && (
              <div className="stats uno">
                <Stat e="Avisos leídos" v={cifras.avisos} n={`en ${cifras.meses} meses`} />
                <p className="nota">
                  Cada aviso se lee y se asocia al empleador, para que contactes a quien sí
                  contrata.
                </p>
              </div>
            )}
          </div>

          <div className="vt-pie">
            <label className="sw">
              <input
                type="checkbox"
                role="switch"
                aria-checked={aviso}
                checked={aviso}
                onChange={(e) => setAviso(e.target.checked)}
              />
              <i />
              <span>Avisarme de nuevas rondas</span>
            </label>
            <button
              type="button"
              className={`toggle${lupa ? ' on' : ''}`}
              aria-pressed={lupa}
              onClick={() => setLupa((x) => !x)}
            >
              {lupa ? 'Fuente a la vista' : 'Ver fuente'}
            </button>
          </div>
          {lupa && (
            <p className="nota fuente-pop">
              Datos abiertos del Gobierno de Canadá
              {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function Stat({ e, v, n }: { e: string; v: number; n: string }) {
  return (
    <div className="stat">
      <p className="cap">{e}</p>
      <p className="valor">
        <Contador valor={v} />
      </p>
      <p className="nota">{n}</p>
    </div>
  )
}
