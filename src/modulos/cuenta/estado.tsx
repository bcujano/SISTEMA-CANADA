'use client'

import Link from 'next/link'
import { useSesion } from '@/lib/nube/sesion'
import type { EstadoGuardado } from '@/lib/nube/usar-guardado-cuenta'

const TEXTO: Record<EstadoGuardado, string> = {
  local: 'Guardado en este dispositivo.',
  sincronizando: 'Guardando en tu cuenta…',
  guardado: 'Guardado en tu cuenta.',
  error:
    'No pudimos guardar en tu cuenta. Tus datos siguen en este dispositivo; recarga para reintentar.',
}

/** Dónde quedan los datos de la persona: en su dispositivo o también en su cuenta. */
export function EstadoCuenta({ estado }: { estado: EstadoGuardado }) {
  const { disponible, usuario, cargando } = useSesion()
  if (!disponible || cargando) return null
  return (
    <p className="text-xs text-tenue" role="status">
      {usuario ? (
        TEXTO[estado]
      ) : (
        <>
          Lo que escribes se queda en este dispositivo.{' '}
          <Link href="/ingresar" className="underline underline-offset-2">
            Ingresa
          </Link>{' '}
          para guardarlo en tu cuenta y verlo desde cualquier lugar.
        </>
      )}
    </p>
  )
}
