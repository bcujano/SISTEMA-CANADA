'use client'

import Link from 'next/link'
import { useSesion } from '@/lib/nube/sesion'

/** Enlace del menú: «Ingresar» o «Mi cuenta». No aparece si las cuentas no están activas. */
export function MenuCuenta() {
  const { disponible, usuario } = useSesion()
  if (!disponible) return null
  return (
    <Link
      href={usuario ? '/cuenta' : '/ingresar'}
      className="rounded-lg px-3 py-2 text-tenue hover:text-tinta"
    >
      {usuario ? 'Mi cuenta' : 'Ingresar'}
    </Link>
  )
}

export function MenuCuentaMovil() {
  const { disponible, usuario } = useSesion()
  if (!disponible) return null
  return (
    <Link
      href={usuario ? '/cuenta' : '/ingresar'}
      className="flex min-h-11 items-center rounded-lg px-3 hover:bg-superficie-2"
    >
      {usuario ? 'Mi cuenta' : 'Ingresar'}
    </Link>
  )
}
