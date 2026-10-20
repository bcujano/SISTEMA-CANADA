'use client'

import { useMemo, useState } from 'react'
import { Aviso, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { fechaLarga, miles } from '@/lib/formato'
import { provinciaEs } from '@/lib/geografia'
import type { ArchivoDemanda } from '@/lib/ingesta/tipos'
import { provinciasConDemanda, rankingDemanda } from '@/lib/mercado'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import { useDatos } from '@/lib/usar-datos'
import { leerListaDeTextos } from '@/lib/validadores'
import { SelectorOcupaciones } from '../ocupaciones/selector'
import { Barras } from './barras'
import { TarjetaOcupacion } from './ocupacion'

/**
 * Panel de mercado laboral: avisos del Job Bank por ocupación, provincia y ciudad. Las
 * ocupaciones elegidas son las mismas de la pantalla de empleadores (mi perfil).
 */
export function Mercado() {
  const carga = useDatos<ArchivoDemanda>('/datos/demanda.json')
  const [nocs, setNocs] = useGuardadoCuenta<string[]>('ocupaciones', [], leerListaDeTextos)
  const [provincia, setProvincia] = useState('')
  const [teer, setTeer] = useState('')

  const datos = carga.estado === 'listo' ? carga.datos : null
  const ocupaciones = useMemo(
    () => Object.entries(datos?.ocupaciones ?? {}).map(([noc, o]) => ({ noc, nombre: o.nombre })),
    [datos],
  )
  const ranking = useMemo(
    () => (datos ? rankingDemanda(datos, { provincia, teer }) : []),
    [datos, provincia, teer],
  )

  if (carga.estado === 'cargando') {
    return (
      <Tarjeta>
        <p className="text-sm text-tenue">Cargando los avisos del Job Bank…</p>
      </Tarjeta>
    )
  }
  if (!datos) {
    return <Aviso>No pudimos cargar el mercado laboral. Recarga la página en unos minutos.</Aviso>
  }

  const fuente = datos.fuentes[datos.fuentes.length - 1]
  const mes = datos.meses[datos.meses.length - 1]

  return (
    <div className="space-y-8">
      <Tarjeta className="grid gap-6 lg:grid-cols-[1fr_minmax(0,20rem)] lg:items-center">
        <div>
          <p className="etiqueta">Avisos publicados en {mes}</p>
          <p className="cifra mt-2 font-display text-5xl font-semibold">
            {miles(datos.total_avisos)}
          </p>
          <p className="mt-2 text-xs text-tenue">
            Fuente: Job Bank del Gobierno de Canadá (datos abiertos)
            {fuente ? `, leído el ${fechaLarga(fuente.leido_en)}` : ''}. Cada aviso es una
            publicación, no una persona contratada.
          </p>
        </div>
        <SelectorOcupaciones ocupaciones={ocupaciones} elegidas={nocs} onChange={setNocs} />
      </Tarjeta>

      {nocs.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Tus ocupaciones</h2>
          {nocs.map((noc) => {
            const o = datos.ocupaciones[noc]
            return o ? (
              <TarjetaOcupacion key={noc} noc={noc} o={o} meses={datos.meses} />
            ) : (
              <Aviso key={noc}>
                No hubo avisos de la ocupación {noc} en {mes}.
              </Aviso>
            )
          })}
        </section>
      )}

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">Dónde hay más demanda</h2>
        <Tarjeta className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">Provincia</span>
              <select
                className={claseCampo}
                value={provincia}
                onChange={(e) => setProvincia(e.target.value)}
              >
                <option value="">Todo Canadá</option>
                {provinciasConDemanda(datos).map(([p, n]) => (
                  <option key={p} value={p}>
                    {provinciaEs(p)} ({miles(n)})
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">Nivel de la ocupación (TEER)</span>
              <select className={claseCampo} value={teer} onChange={(e) => setTeer(e.target.value)}>
                <option value="">Todos</option>
                {[0, 1, 2, 3, 4, 5].map((t) => (
                  <option key={t} value={String(t)}>
                    TEER {t}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <Barras
            filas={ranking.map((r) => ({
              etiqueta: `${r.nombre} (${r.noc})`,
              valor: r.avisos,
              extra: `${miles(r.vacantes)} vacantes`,
            }))}
            formato={miles}
          />
          <p className="text-xs text-tenue">
            Para ver una ocupación en detalle, agrégala arriba en «Mis ocupaciones».
          </p>
        </Tarjeta>
      </section>
    </div>
  )
}
