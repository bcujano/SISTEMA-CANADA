'use client'

import Link from 'next/link'
import { Tarjeta } from '@/components/ui/primitivos'
import { frasesDe } from '@/lib/curriculo/congruencia'
import type { Curriculos } from '@/lib/curriculo/esquema'
import { miles } from '@/lib/formato'

/** Los perfiles armados: cada uno con su NOC verificada, sus cifras oficiales y lo que no puede afirmar. */
export function ListaPerfiles({
  c,
  elegido,
  elegir,
  usarNoc,
}: {
  c: Curriculos
  elegido: string | null
  elegir: (id: string) => void
  usarNoc: (noc: string) => void
}) {
  return (
    <div className="space-y-3">
      {c.variantes.map((v) => {
        const n = frasesDe(v)
        const ev = v.evidencia
        return (
          <Tarjeta
            key={v.id}
            className={`space-y-2 ${elegido === v.id ? 'ring-2 ring-acento' : ''}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-display text-lg font-semibold">{v.titulo_objetivo}</p>
                <p className="text-xs text-tenue">
                  NOC {v.noc} · {ev.nombre}
                  {ev.teer !== null ? ` · TEER ${ev.teer}` : ''}
                </p>
              </div>
              <button
                type="button"
                className="rounded-full bg-acento px-3 py-1 text-xs font-semibold text-acento-tinta"
                onClick={() => elegir(v.id)}
              >
                {elegido === v.id ? 'Viendo' : 'Ver currículo'}
              </button>
            </div>
            <p className="text-sm">{v.enfoque}</p>
            <p className="text-xs text-tenue">
              {miles(ev.empleadores)} empleadores con permiso para contratar del extranjero
              {ev.avisos !== null ? ` · ${miles(ev.avisos)} avisos de empleo` : ''} · datos abiertos
              del Gobierno de Canadá.{' '}
              <button type="button" className="underline" onClick={() => usarNoc(v.noc)}>
                Buscar empleadores
              </button>
            </p>
            {n < 2 && (
              <p className="text-xs text-aviso">
                Tu texto respalda pocas frases para este perfil: agrega detalle real de tus
                funciones en «Mi trayectoria».
              </p>
            )}
            {v.descartadas > 0 && (
              <p className="text-xs text-tenue">
                Quitamos {v.descartadas} frase{v.descartadas === 1 ? '' : 's'} que no se podía
                {v.descartadas === 1 ? '' : 'n'} respaldar con lo que escribiste.
              </p>
            )}
            {v.brechas.length > 0 && (
              <details className="text-sm">
                <summary className="cursor-pointer text-tenue">
                  Lo que este puesto suele pedir y aún no demuestras ({v.brechas.length})
                </summary>
                <ul className="mt-2 space-y-1">
                  {v.brechas.map((b) => (
                    <li key={b.funcion}>
                      <span className="font-medium">{b.funcion}:</span> {b.paso}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </Tarjeta>
        )
      })}
      {c.nocs_no_verificados.length > 0 && (
        <p className="text-xs text-tenue">
          Descartamos {c.nocs_no_verificados.join(', ')}: no están en la lista oficial que usamos.
        </p>
      )}
      {c.nota_cobertura && <p className="text-sm text-tenue">{c.nota_cobertura}</p>}
      <p className="text-xs text-tenue">
        Estos currículos son para buscar empleo. Ante IRCC, la ocupación (NOC) la define lo que
        realmente hiciste: tus funciones deben coincidir con la descripción principal y la mayoría
        de las funciones de esa NOC. Declarar otra es tergiversación.{' '}
        <Link href="/aviso-legal" className="underline">
          Aviso legal
        </Link>
      </p>
    </div>
  )
}
