'use client'

import { useMemo, useState } from 'react'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'

type Col = 'categoria' | 'fecha' | 'invitaciones' | 'corte'

/** Datos reales: tres contadores y una tabla que se ordena, se filtra y se selecciona. */
export function Datos({ datos }: { datos: DatosLanding }) {
  const [orden, setOrden] = useState<{ c: Col; asc: boolean }>({ c: 'fecha', asc: false })
  const [q, setQ] = useState('')
  const [marcadas, setMarcadas] = useState<Set<string>>(new Set())
  const [ver, setVer] = useState({ fecha: true, invitaciones: true })
  const { cifras } = datos

  const filas = useMemo(() => {
    const f = datos.rondas.filter((r) =>
      categoriaEnEspanol(r.categoria).toLowerCase().includes(q.trim().toLowerCase()),
    )
    const val = (r: (typeof f)[number]) =>
      orden.c === 'categoria' ? categoriaEnEspanol(r.categoria) : r[orden.c]
    return [...f].sort((a, b) => {
      const x = val(a)
      const y = val(b)
      const d = x < y ? -1 : x > y ? 1 : 0
      return orden.asc ? d : -d
    })
  }, [datos.rondas, q, orden])

  const th = (c: Col, t: string) => (
    <th aria-sort={orden.c === c ? (orden.asc ? 'ascending' : 'descending') : 'none'}>
      <button
        type="button"
        onClick={() => setOrden((o) => ({ c, asc: o.c === c ? !o.asc : false }))}
      >
        {t} <span aria-hidden>{orden.c === c ? (orden.asc ? '↑' : '↓') : '↕'}</span>
      </button>
    </th>
  )

  return (
    <section className="datos-sec" id="datos">
      <div className="ancho">
        <Revelar>
          <p className="cap">Datos reales</p>
          <h2>Lo que pasa en Canadá, leído por ti</h2>
        </Revelar>
        <div className="datos-rej">
          <div className="contadores">
            {[
              { e: 'Rondas registradas', v: datos.rondasTotal, n: 'rondas de Express Entry' },
              {
                e: 'Empleadores',
                v: cifras.empleadores,
                n: 'con permiso para contratar del extranjero',
              },
              { e: 'Avisos de empleo', v: cifras.avisos, n: `leídos en ${cifras.meses} meses` },
            ].map((s, i) => (
              <Revelar key={s.e} retraso={i * 0.1} className="stat grande glow">
                <p className="cap">{s.e}</p>
                <p className="valor">
                  <Contador valor={s.v} />
                </p>
                <p className="nota">{s.n}</p>
              </Revelar>
            ))}
          </div>
          <Revelar desde="der" className="tarjeta tabla-c">
            <div className="tabla-cab">
              <p className="cap">Últimas rondas de Express Entry</p>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Filtrar categoría…"
                aria-label="Filtrar por categoría"
              />
            </div>
            <div className="tabla-ver">
              {(['fecha', 'invitaciones'] as const).map((k) => (
                <label key={k} className="sw">
                  <input
                    type="checkbox"
                    role="switch"
                    aria-checked={ver[k]}
                    checked={ver[k]}
                    onChange={(e) => setVer((v) => ({ ...v, [k]: e.target.checked }))}
                  />
                  <i />
                  <span>{k === 'fecha' ? 'Fecha' : 'Invitaciones'}</span>
                </label>
              ))}
            </div>
            {datos.rondas.length === 0 ? (
              <p className="nota">Ahora mismo no pudimos leer las rondas. Vuelve en un rato.</p>
            ) : (
              <div className="tabla-sc">
                <table>
                  <thead>
                    <tr>
                      <th aria-label="Seleccionar" />
                      {th('categoria', 'Categoría')}
                      {ver.fecha && th('fecha', 'Fecha')}
                      {ver.invitaciones && th('invitaciones', 'Invitaciones')}
                      {th('corte', 'Corte')}
                    </tr>
                  </thead>
                  <tbody>
                    {filas.map((r) => (
                      <tr key={r.etiqueta} className={marcadas.has(r.etiqueta) ? 'sel' : ''}>
                        <td>
                          <input
                            type="checkbox"
                            aria-label={`Seleccionar ${categoriaEnEspanol(r.categoria)}`}
                            checked={marcadas.has(r.etiqueta)}
                            onChange={() =>
                              setMarcadas((s) => {
                                const n = new Set(s)
                                if (!n.delete(r.etiqueta)) n.add(r.etiqueta)
                                return n
                              })
                            }
                          />
                        </td>
                        <td className="fuerte">{categoriaEnEspanol(r.categoria)}</td>
                        {ver.fecha && <td>{fechaLarga(r.fecha)}</td>}
                        {ver.invitaciones && <td>{miles(r.invitaciones)}</td>}
                        <td>
                          <span className="badge b-solido">{r.corte}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p className="nota">
              {marcadas.size} de {filas.length} seleccionadas · Datos abiertos del Gobierno de
              Canadá
              {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
            </p>
          </Revelar>
        </div>
      </div>
    </section>
  )
}
