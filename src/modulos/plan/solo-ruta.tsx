'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { Tarjeta } from '@/components/ui/primitivos'
import { usePlan } from './usar-plan'

/** Aviso de que algo es del plan Ruta, con el paso para tenerlo. */
export function AvisoRuta({ que, conSesion }: { que: string; conSesion: boolean }) {
  return (
    <Tarjeta className="space-y-3">
      <p className="font-display text-xl font-semibold">{que} es parte del plan Ruta</p>
      <p className="text-sm text-tenue">
        {conSesion
          ? 'Tu cuenta está en el plan Explorar. Tu puntaje, tus caminos y las rondas siguen abiertos.'
          : 'Ingresa con tu cuenta del plan Ruta. Tu puntaje, tus caminos y las rondas son gratis.'}
      </p>
      <Link
        href={conSesion ? '/pagar' : '/ingresar'}
        className="inline-flex min-h-11 items-center text-sm font-semibold text-acento underline"
      >
        {conSesion ? 'Activar el plan Ruta' : 'Ingresar o crear cuenta'}
      </Link>
    </Tarjeta>
  )
}

export function SoloRuta({ que, children }: { que: string; children: ReactNode }) {
  const plan = usePlan()
  if (plan === 'cargando') return <p className="text-sm text-tenue">Un momento…</p>
  if (plan === 'ruta') return children
  return <AvisoRuta que={que} conSesion={plan === 'sin_plan'} />
}
