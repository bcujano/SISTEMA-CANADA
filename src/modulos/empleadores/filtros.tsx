'use client'

import { claseCampo, Tarjeta } from '@/components/ui/primitivos'
import type { Filtros } from '@/lib/empleadores-filtro'
import { corrienteEs, provinciaEs } from '@/lib/geografia'
import type { OcupacionBuscable } from '@/lib/ocupaciones'
import { SelectorOcupaciones } from '../ocupaciones/selector'

type Props = {
  filtros: Filtros
  cambiar: (parcial: Partial<Filtros>) => void
  ocupaciones: OcupacionBuscable[]
  provincias: [string, number][]
  corrientes: [string, number][]
}

function Campo({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: el control llega como hijo dentro de la etiqueta
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{etiqueta}</span>
      {children}
    </label>
  )
}

export function PanelFiltros({ filtros, cambiar, ocupaciones, provincias, corrientes }: Props) {
  return (
    <Tarjeta className="space-y-4">
      <h2 className="font-display text-lg font-semibold">Filtros</h2>
      <SelectorOcupaciones
        ocupaciones={ocupaciones}
        elegidas={filtros.nocs}
        onChange={(nocs) => cambiar({ nocs })}
      />
      <Campo etiqueta="Nombre del empleador">
        <input
          className={claseCampo}
          value={filtros.texto}
          placeholder="Ej.: constructora"
          onChange={(e) => cambiar({ texto: e.target.value })}
        />
      </Campo>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <Campo etiqueta="Provincia">
          <select
            className={claseCampo}
            value={filtros.provincia}
            onChange={(e) => cambiar({ provincia: e.target.value })}
          >
            <option value="">Todas</option>
            {provincias.map(([p, n]) => (
              <option key={p} value={p}>
                {provinciaEs(p)} ({n})
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Ciudad">
          <input
            className={claseCampo}
            value={filtros.ciudad}
            placeholder="Ej.: Calgary"
            onChange={(e) => cambiar({ ciudad: e.target.value })}
          />
        </Campo>
        <Campo etiqueta="Corriente del programa">
          <select
            className={claseCampo}
            value={filtros.corriente}
            onChange={(e) => cambiar({ corriente: e.target.value })}
          >
            <option value="">Todas</option>
            {corrientes.map(([c, n]) => (
              <option key={c} value={c}>
                {corrienteEs(c)} ({n})
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Nivel de la ocupación (TEER)">
          <select
            className={claseCampo}
            value={filtros.teer}
            onChange={(e) => cambiar({ teer: e.target.value })}
          >
            <option value="">Todos</option>
            {[0, 1, 2, 3, 4, 5].map((t) => (
              <option key={t} value={String(t)}>
                TEER {t}
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Veces con LMIA (trimestres)">
          <select
            className={claseCampo}
            value={filtros.minTrimestres}
            onChange={(e) => cambiar({ minTrimestres: Number(e.target.value) })}
          >
            <option value={1}>Cualquiera</option>
            <option value={2}>En 2 o más</option>
            <option value={3}>En 3 o más</option>
            <option value={4}>En los 4</option>
          </select>
        </Campo>
        <Campo etiqueta="Ordenar por">
          <select
            className={claseCampo}
            value={filtros.orden}
            onChange={(e) => cambiar({ orden: e.target.value as Filtros['orden'] })}
          >
            <option value="relevancia">Más puestos en mis ocupaciones</option>
            <option value="recurrencia">Contratan del extranjero más seguido</option>
            <option value="puestos">Más puestos en total</option>
            <option value="nombre">Nombre</option>
          </select>
        </Campo>
      </div>
    </Tarjeta>
  )
}
