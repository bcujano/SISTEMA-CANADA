import { Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { fechaInglesa, miles } from '@/lib/formato'
import type { Ronda } from '@/lib/rondas'

/** Cuántos candidatos hay en cada tramo de puntaje, según la última distribución publicada. */
export function Distribucion({ ronda }: { ronda: Ronda }) {
  const tramos = [...ronda.distribucion.tramos].sort((a, b) => b.desde - a.desde)
  const mayor = Math.max(...tramos.map((t) => t.candidatos), 1)
  return (
    <Tarjeta>
      <Etiqueta>Competencia en el sistema</Etiqueta>
      <p className="mt-1 text-sm text-tenue">
        {ronda.distribucion.total !== null && (
          <>
            <span className="cifra font-semibold text-tinta">
              {miles(ronda.distribucion.total)}
            </span>{' '}
            perfiles activos{' '}
          </>
        )}
        {ronda.distribucion.al && <>al {fechaInglesa(ronda.distribucion.al)}</>}
      </p>
      <ul className="mt-4 space-y-2">
        {tramos.map((t) => (
          <li
            key={t.desde}
            className="grid grid-cols-[5.5rem_1fr_4.5rem] items-center gap-3 text-xs"
          >
            <span className="cifra text-tenue">
              {t.desde}–{t.hasta}
            </span>
            <span className="h-2 rounded-full bg-superficie-2">
              <span
                className="block h-2 rounded-full bg-acento"
                style={{ width: `${(t.candidatos / mayor) * 100}%` }}
              />
            </span>
            <span className="cifra text-right">{miles(t.candidatos)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-tenue">Fuente: datos oficiales de IRCC.</p>
    </Tarjeta>
  )
}
