'use client'

import { useId, useMemo, useState } from 'react'
import { claseCampo } from '@/components/ui/primitivos'
import { buscarOcupaciones, etiquetaTeer, type OcupacionBuscable } from '@/lib/ocupaciones'

/**
 * Elige las ocupaciones de la persona (mi perfil): se busca por nombre, en español o inglés, o
 * por código NOC. Las elegidas quedan como fichas que se pueden quitar.
 */
export function SelectorOcupaciones({
  ocupaciones,
  elegidas,
  onChange,
}: {
  ocupaciones: OcupacionBuscable[]
  elegidas: string[]
  onChange: (nocs: string[]) => void
}) {
  const [texto, setTexto] = useState('')
  const id = useId()
  const nombres = useMemo(() => new Map(ocupaciones.map((o) => [o.noc, o.nombre])), [ocupaciones])
  const sugerencias = useMemo(
    () => buscarOcupaciones(texto, ocupaciones).filter((o) => !elegidas.includes(o.noc)),
    [texto, ocupaciones, elegidas],
  )

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">
        Mis ocupaciones
      </label>
      <input
        id={id}
        className={claseCampo}
        value={texto}
        placeholder="Ej.: construcción, carpintero, 70010"
        onChange={(e) => setTexto(e.target.value)}
        autoComplete="off"
      />
      <p className="text-xs text-tenue">
        Busca en español o por código. Los nombres oficiales de la NOC están en inglés.
      </p>
      {sugerencias.length > 0 && (
        <ul className="max-h-56 overflow-auto rounded-xl border border-borde bg-superficie text-sm shadow-tarjeta">
          {sugerencias.map((o) => (
            <li key={o.noc}>
              <button
                type="button"
                className="flex min-h-11 w-full items-center justify-between gap-3 px-3 text-left hover:bg-superficie-2"
                onClick={() => {
                  onChange([...elegidas, o.noc])
                  setTexto('')
                }}
              >
                <span>{o.nombre}</span>
                <span className="cifra shrink-0 text-xs text-tenue">
                  {o.noc} · {etiquetaTeer(o.noc)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {elegidas.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {elegidas.map((noc) => (
            <li key={noc}>
              <button
                type="button"
                onClick={() => onChange(elegidas.filter((x) => x !== noc))}
                aria-label={`Quitar ${nombres.get(noc) ?? noc}`}
                className="inline-flex min-h-9 items-center gap-2 rounded-full bg-acento-suave px-3 text-xs font-medium text-acento"
              >
                {nombres.get(noc) ?? noc} <span aria-hidden>×</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
