'use client'

import Link from 'next/link'
import { useSesion } from '@/lib/nube/sesion'

/** Acceso de la cabecera pública: «Entrar a mi plan» si ya hay sesión; si no, «Ingresar» y el botón de empezar. */
export function EnlaceCuenta() {
  const { disponible, usuario } = useSesion()
  return (
    <div className="flex items-center gap-2 text-sm">
      {disponible && !usuario && (
        <Link href="/ingresar" className="rounded-lg px-3 py-2 text-tenue hover:text-tinta">
          Ingresar
        </Link>
      )}
      <Link
        href={usuario ? '/empieza' : '/puntaje'}
        className="rounded-lg bg-tinta px-3 py-2 font-semibold whitespace-nowrap text-fondo hover:opacity-90"
      >
        {usuario ? 'Ir a mi plan' : 'Calcula tu puntaje'}
      </Link>
    </div>
  )
}
