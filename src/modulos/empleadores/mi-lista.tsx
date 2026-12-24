'use client'

import { Boton, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { provinciaEs } from '@/lib/geografia'
import { useSesion } from '@/lib/nube/sesion'
import { aCsv, ETAPAS, type Etapa, type Prospecto } from '@/lib/prospectos'

function descargarCsv(lista: Prospecto[]) {
  const url = URL.createObjectURL(new Blob([`﻿${aCsv(lista)}`], { type: 'text/csv' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'mis-empleadores.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export function MiLista({
  lista,
  cambiar,
  quitar,
}: {
  lista: Prospecto[]
  cambiar: (id: string, c: { etapa?: Etapa; nota?: string }) => void
  quitar: (id: string) => void
}) {
  const { usuario } = useSesion()
  if (lista.length === 0) {
    return (
      <Tarjeta>
        <p className="font-display text-xl font-semibold">Tu lista está vacía</p>
        <p className="mt-2 text-sm text-tenue">
          Busca empleadores en la otra pestaña y agrégalos aquí para llevar el seguimiento: a quién
          escribiste, quién respondió y quién sigue.
        </p>
      </Tarjeta>
    )
  }
  const porEtapa = ETAPAS.map(
    (e) => [e.texto, lista.filter((p) => p.etapa === e.id).length] as const,
  )
  return (
    <div className="space-y-4">
      <Tarjeta className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold">Mi lista · {lista.length}</h2>
          <Boton variante="secundario" onClick={() => descargarCsv(lista)}>
            Descargar para Excel
          </Boton>
        </div>
        <ul className="flex flex-wrap gap-2 text-xs">
          {porEtapa.map(([texto, n]) => (
            <li key={texto} className="rounded-full bg-superficie-2 px-3 py-1 text-tenue">
              {texto}: <span className="cifra font-semibold text-tinta">{n}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-tenue">
          {usuario
            ? 'Tu lista se guarda en tu cuenta.'
            : 'Tu lista se guarda en este dispositivo. Al crear tu cuenta quedará guardada en tu perfil.'}
        </p>
      </Tarjeta>

      {lista.map((p) => (
        <Tarjeta key={p.id} className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold">{p.nombre}</h3>
              <p className="text-sm text-tenue">
                {p.ciudad} · {provinciaEs(p.provincia)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => quitar(p.id)}
              className="min-h-11 px-2 text-sm text-tenue underline underline-offset-2"
            >
              Quitar
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-[12rem_1fr]">
            <select
              aria-label={`Etapa de ${p.nombre}`}
              className={claseCampo}
              value={p.etapa}
              onChange={(e) => cambiar(p.id, { etapa: e.target.value as Etapa })}
            >
              {ETAPAS.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.texto}
                </option>
              ))}
            </select>
            <input
              aria-label={`Nota sobre ${p.nombre}`}
              className={claseCampo}
              value={p.nota}
              placeholder="Nota: con quién hablaste, qué dijeron, qué sigue"
              onChange={(e) => cambiar(p.id, { nota: e.target.value })}
            />
          </div>
        </Tarjeta>
      ))}
    </div>
  )
}
