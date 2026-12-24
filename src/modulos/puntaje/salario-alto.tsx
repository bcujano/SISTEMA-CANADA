'use client'

import { useId, useState } from 'react'
import { claseCampo } from '@/components/ui/primitivos'
import { buscarOcupaciones } from '@/lib/ocupaciones'
import { CRS_2026_10 } from '@/lib/reglas/datos/crs-2026-10'
import { FUENTE_SALARIO_ALTO } from '@/lib/reglas/datos/fuentes'
import { nivelSalarioAlto, OCUPACIONES_SALARIO_ALTO } from '@/lib/reglas/datos/salario-alto-2026-11'

/**
 * Busca la ocupación dentro de la lista oficial de salario alto. Si no aparece, no suma puntos:
 * se dice así y se deja el enlace para comprobarlo.
 */
export function SelectorSalarioAlto({
  titulo,
  tipo,
  noc,
  onChange,
}: {
  titulo: string
  tipo: 'oferta' | 'experiencia'
  noc: string
  onChange: (noc: string) => void
}) {
  const [texto, setTexto] = useState('')
  const id = useId()
  const nivel = nivelSalarioAlto(noc)
  const sugerencias = buscarOcupaciones(texto, OCUPACIONES_SALARIO_ALTO, 8)
  const nombre = OCUPACIONES_SALARIO_ALTO.find((o) => o.noc === noc)?.nombre

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        {titulo}
      </label>
      {nivel ? (
        <button
          type="button"
          onClick={() => onChange('')}
          className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl bg-acento-suave px-3 text-left text-sm text-acento"
        >
          <span>
            {nombre} ({noc}): suma {CRS_2026_10.integracion[tipo][nivel]} puntos
          </span>
          <span className="shrink-0 text-xs underline">Quitar</span>
        </button>
      ) : (
        <input
          id={id}
          className={claseCampo}
          value={texto}
          placeholder="Busca por nombre o código NOC"
          onChange={(e) => setTexto(e.target.value)}
          autoComplete="off"
        />
      )}
      {sugerencias.length > 0 && !nivel && (
        <ul className="max-h-56 overflow-auto rounded-xl border border-borde bg-superficie text-sm">
          {sugerencias.map((o) => (
            <li key={o.noc}>
              <button
                type="button"
                className="flex min-h-11 w-full items-center justify-between gap-3 px-3 text-left hover:bg-superficie-2"
                onClick={() => {
                  onChange(o.noc)
                  setTexto('')
                }}
              >
                <span>{o.nombre}</span>
                <span className="cifra shrink-0 text-xs text-tenue">{o.noc}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="text-xs text-tenue">
        Solo suman las ocupaciones de la{' '}
        <a href={FUENTE_SALARIO_ALTO.url} className="underline" target="_blank" rel="noreferrer">
          lista oficial de salario alto
        </a>
        . Si la tuya no aparece, no suma. Déjalo vacío si no aplica.
      </p>
    </div>
  )
}
