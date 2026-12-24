'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { siguienteTarea } from '@/lib/empieza'
import { usePlan } from '../plan/usar-plan'
import { useProgreso } from './usar-progreso'

/** Pantallas donde el aviso estorba: las del propio arranque, la cuenta y el equipo. */
const SIN_AVISO = ['/empieza', '/estrategia', '/cuenta', '/admin', '/ayuda']

/**
 * Cinta fina arriba de cada pantalla con el siguiente paso pendiente: así todo el sistema empuja
 * hacia lo siguiente y nadie se pierde entre pantallas.
 */
export function SiguientePaso() {
  const ruta = usePathname()
  const { tareas } = useProgreso()
  const siguiente = siguienteTarea(tareas, usePlan() !== 'sin_plan')
  if (!siguiente || SIN_AVISO.some((r) => ruta.startsWith(r))) return null
  const hechas = tareas.filter((t) => t.hecho).length

  return (
    <div className="border-b border-borde bg-acento-suave print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-sm sm:px-6">
        <p className="min-w-0 truncate">
          <span className="cifra text-tenue">
            {hechas}/{tareas.length}
          </span>{' '}
          <span className="font-semibold">Siguiente paso:</span> {siguiente.titulo}
        </p>
        <Link
          href={siguiente.href}
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-acento underline-offset-2 hover:underline"
        >
          {siguiente.accion}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  )
}
