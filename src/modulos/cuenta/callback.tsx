'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Aviso } from '@/components/ui/primitivos'
import { useSesion } from '@/lib/nube/sesion'

/** Solo se vuelve a rutas internas del sitio: un enlace armado por otra persona no puede sacar de aquí. */
export const rutaSegura = (ruta: string | null) =>
  ruta && /^\/[^/\\]/.test(ruta) ? ruta : '/empieza'

/**
 * Vuelta desde el enlace del correo (confirmación o recuperación de contraseña). Supabase ya
 * intercambia el código por la sesión al cargar la página: aquí solo se espera esa sesión.
 */
export function Callback() {
  const { cliente } = useSesion()
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!cliente) return
    const siguiente = rutaSegura(new URL(window.location.href).searchParams.get('siguiente'))
    cliente.auth
      .getSession()
      .then(({ data }) => {
        if (data.session) window.location.replace(siguiente)
        else setError(true)
      })
      .catch(() => setError(true))
  }, [cliente])

  if (error) {
    return (
      <Aviso>
        El enlace venció o ya se usó.{' '}
        <Link href="/ingresar" className="underline">
          Vuelve a ingresar
        </Link>{' '}
        o pide uno nuevo desde «Olvidé mi contraseña».
      </Aviso>
    )
  }
  return <p className="text-sm text-tenue">Entrando a tu cuenta…</p>
}
