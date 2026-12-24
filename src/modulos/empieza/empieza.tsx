'use client'

import { Check } from 'lucide-react'
import Link from 'next/link'
import { Enlace, Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { siguienteTarea } from '@/lib/empieza'
import { EstadoCuenta } from '../cuenta/estado'
import { usePlan } from '../plan/usar-plan'
import { AvanceGarantia } from './garantia'
import { useProgreso } from './usar-progreso'

/** Las tareas de arranque con su avance: la primera sin hacer es el siguiente paso. */
export function Empieza() {
  const { tareas, estado } = useProgreso()
  const hechas = tareas.filter((t) => t.hecho).length
  const sinPlan = usePlan() === 'sin_plan'
  const siguiente = siguienteTarea(tareas, !sinPlan)

  return (
    <div className="space-y-6">
      <Tarjeta className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Etiqueta>Tu avance</Etiqueta>
            <p className="cifra mt-2 font-display text-5xl font-semibold">
              {hechas}
              <span className="text-2xl font-normal text-tenue"> de {tareas.length}</span>
            </p>
          </div>
          {siguiente ? (
            <Enlace href={siguiente.href}>{siguiente.accion}</Enlace>
          ) : (
            <p className="max-w-56 text-right text-sm text-tenue">
              {hechas === tareas.length
                ? 'Terminaste el arranque. Sigue contactando empleadores y revisa tu mapa cada semana.'
                : 'Completaste lo del plan Explorar. Los demás pasos son del plan Ruta.'}
            </p>
          )}
        </div>
        <progress className="sr-only" value={hechas} max={tareas.length} />
        <div className="h-2 overflow-hidden rounded-full bg-superficie-2" aria-hidden>
          <div
            className="h-full rounded-full bg-acento transition-all"
            style={{ width: `${(hechas / tareas.length) * 100}%` }}
          />
        </div>
        <EstadoCuenta estado={estado} />
      </Tarjeta>

      <ol className="space-y-3">
        {tareas.map((t, i) => (
          <li key={t.id}>
            <Tarjeta className="flex items-start gap-4">
              <span
                className={
                  t.hecho
                    ? 'flex size-8 shrink-0 items-center justify-center rounded-full bg-ok-suave text-ok'
                    : 'cifra flex size-8 shrink-0 items-center justify-center rounded-full bg-superficie-2 text-sm font-semibold text-tenue'
                }
              >
                {t.hecho ? <Check className="size-4" aria-label="Hecho" /> : i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{t.titulo}</p>
                <p className="mt-1 text-sm text-tenue">{t.detalle}</p>
                {t.avance && (
                  <p className="cifra mt-2 text-xs text-tenue">
                    {t.avance.actual} de {t.avance.meta}
                  </p>
                )}
              </div>
              {!t.hecho && (
                <Link
                  href={sinPlan && t.delPlanRuta ? '/pagar' : t.href}
                  className="shrink-0 text-sm font-semibold text-acento underline"
                >
                  {sinPlan && t.delPlanRuta ? 'Plan Ruta' : t.accion}
                </Link>
              )}
            </Tarjeta>
          </li>
        ))}
      </ol>

      {!sinPlan && <AvanceGarantia />}
    </div>
  )
}
