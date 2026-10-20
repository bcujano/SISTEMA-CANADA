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
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!cliente) return
    const siguiente = rutaSegura(new URL(window.location.href).searchParams.get('siguiente'))
    // `initialize` termina de leer el enlace (intercambia el código por la sesión) y dice si algo falló.
    cliente.auth
      .initialize()
      .then(async ({ error: falla }) => {
        const { data } = await cliente.auth.getSession()
        if (data.session) window.location.replace(siguiente)
        else setError(falla?.message ?? 'No hay una sesión para este enlace.')
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Error desconocido'))
  }, [cliente])

  if (error) {
    return (
      <div className="space-y-3">
        <Aviso>
          No pudimos abrir tu cuenta con este enlace. Puede haber vencido o ser de un correo
          anterior:{' '}
          <Link href="/ingresar" className="underline">
            vuelve a ingresar
          </Link>{' '}
          y pide uno nuevo con «Olvidé mi contraseña». Ábrelo en el mismo navegador y usa solo el
          correo más reciente.
        </Aviso>
        <p className="text-xs text-tenue">Detalle técnico: {error}</p>
      </div>
    )
  }
  return <p className="text-sm text-tenue">Entrando a tu cuenta…</p>
}
