'use client'

import { useEffect, useMemo, useState } from 'react'
import { Aviso, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { miles } from '@/lib/formato'
import { calcularEmbudo, type Evento, resumenPorCampana } from '@/lib/medicion/eventos'
import { useSesion } from '@/lib/nube/sesion'

const PAGINA = 1000
const PAGINAS_MAX = 20
const DIAS = [7, 30, 90] as const

/** Embudo de ventas medido con eventos reales: cuánta gente llega a cada etapa y de qué anuncio viene. */
export function Embudo() {
  const { cliente, usuario, rol, cargando } = useSesion()
  const [dias, setDias] = useState<(typeof DIAS)[number]>(30)
  const [eventos, setEventos] = useState<Evento[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const esEquipo = rol === 'super_admin' || rol === 'admin'

  useEffect(() => {
    if (!cliente || !esEquipo) return
    let vigente = true
    setEventos(null)
    setError(null)
    const desde = new Date(Date.now() - dias * 86_400_000).toISOString()
    ;(async () => {
      const todos: Evento[] = []
      for (let i = 0; i < PAGINAS_MAX; i++) {
        const { data, error: e } = await cliente
          .from('medicion')
          .select('visitante, nombre, creado_en, fuente')
          .gte('creado_en', desde)
          .order('creado_en', { ascending: true })
          .range(i * PAGINA, (i + 1) * PAGINA - 1)
        if (e) throw e
        todos.push(...((data ?? []) as Evento[]))
        if (!data || data.length < PAGINA) break
      }
      if (vigente) setEventos(todos)
    })().catch(
      () => vigente && setError('No pudimos cargar la medición. ¿Ya aplicaste la migración 0005?'),
    )
    return () => {
      vigente = false
    }
  }, [cliente, esEquipo, dias])

  const embudo = useMemo(() => calcularEmbudo(eventos ?? []), [eventos])
  const campanas = useMemo(() => resumenPorCampana(eventos ?? []), [eventos])

  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario || !esEquipo) return <Aviso>Esta sección es solo para el equipo.</Aviso>

  const maximo = Math.max(1, ...embudo.map((f) => f.personas))
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm text-tenue" htmlFor="dias">
          Periodo
        </label>
        <select
          id="dias"
          className={`${claseCampo} w-auto`}
          value={dias}
          onChange={(e) => setDias(Number(e.target.value) as (typeof DIAS)[number])}
        >
          {DIAS.map((d) => (
            <option key={d} value={d}>
              Últimos {d} días
            </option>
          ))}
        </select>
      </div>
      {error && <Aviso>{error}</Aviso>}
      {eventos === null && !error && <p className="text-sm text-tenue">Cargando…</p>}

      {eventos !== null && (
        <>
          <Tarjeta className="space-y-4">
            <p className="etiqueta">Embudo (personas distintas)</p>
            <ol className="space-y-3">
              {embudo.map((f) => (
                <li key={f.evento}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-semibold">{f.texto}</span>
                    <span className="cifra">
                      {miles(f.personas)}
                      {f.desdeAnterior !== null && (
                        <span className="ml-2 text-xs text-tenue">
                          {f.desdeAnterior}% de la etapa anterior · {f.desdeInicio}% del inicio
                        </span>
                      )}
                    </span>
                  </div>
                  <div
                    className="mt-1 h-2 overflow-hidden rounded-full bg-superficie-2"
                    aria-hidden
                  >
                    <div
                      className="h-full rounded-full bg-acento"
                      style={{ width: `${(f.personas / maximo) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-xs text-tenue">
              Un visitante cuenta una vez por etapa. Si una persona cambia de dispositivo, cuenta
              como dos. Con pocas visitas los porcentajes no dicen nada: espera a tener al menos
              unos cientos.
            </p>
          </Tarjeta>

          <Tarjeta className="space-y-3 p-0 sm:p-0">
            <p className="etiqueta px-5 pt-5">Por campaña de anuncios (utm_campaign)</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] text-sm">
                <thead>
                  <tr className="border-y border-borde text-left">
                    <th className="etiqueta px-5 py-3">Campaña</th>
                    <th className="etiqueta px-5 py-3">Visitas</th>
                    <th className="etiqueta px-5 py-3">Registros</th>
                    <th className="etiqueta px-5 py-3">Estrategias</th>
                    <th className="etiqueta px-5 py-3">Registro / visita</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borde">
                  {campanas.map((c) => (
                    <tr key={c.campana}>
                      <td className="px-5 py-3 break-all">{c.campana}</td>
                      <td className="cifra px-5 py-3">{miles(c.visitas)}</td>
                      <td className="cifra px-5 py-3">{miles(c.registros)}</td>
                      <td className="cifra px-5 py-3">{miles(c.estrategias)}</td>
                      <td className="cifra px-5 py-3">
                        {c.conversion === null ? '—' : `${c.conversion}%`}
                      </td>
                    </tr>
                  ))}
                  {campanas.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-5 py-6 text-center text-tenue">
                        Todavía no hay visitas en este periodo.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Tarjeta>

          <Tarjeta className="space-y-2">
            <p className="etiqueta">Cómo etiquetar cada anuncio de Meta</p>
            <p className="text-sm text-tenue">
              En el anuncio, en «Parámetros de URL», pega esto (cambia el nombre de la campaña y del
              anuncio):
            </p>
            <code className="block rounded-lg bg-superficie-2 p-3 text-xs break-all">
              utm_source=meta&amp;utm_medium=paid&amp;utm_campaign=NOMBRE_CAMPAÑA&amp;utm_content=NOMBRE_ANUNCIO
            </code>
          </Tarjeta>
        </>
      )}
    </div>
  )
}
