'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Aviso, Boton, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { cambiarClave } from '@/lib/nube/autenticacion'
import { useSesion } from '@/lib/nube/sesion'

/** Elegir una contraseña nueva: sirve al venir del enlace de recuperación y también desde la cuenta. */
export function NuevaClave() {
  const { cliente, usuario, cargando } = useSesion()
  const router = useRouter()
  const [clave, setClave] = useState('')
  const [mensaje, setMensaje] = useState<string | null>(null)
  const [listo, setListo] = useState(false)

  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario)
    return <Aviso>Para cambiar tu contraseña primero ingresa con el enlace que te enviamos.</Aviso>
  if (listo) {
    return (
      <Aviso tono="ok">
        Contraseña cambiada.{' '}
        <button type="button" onClick={() => router.push('/empieza')} className="underline">
          Ir a mi plan
        </button>
      </Aviso>
    )
  }

  return (
    <Tarjeta>
      <form
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault()
          if (!cliente) return
          const r = await cambiarClave(cliente, clave)
          if (r.ok) setListo(true)
          else setMensaje(r.mensaje)
        }}
      >
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">Contraseña nueva</span>
          <input
            type="password"
            required
            autoComplete="new-password"
            className={claseCampo}
            value={clave}
            onChange={(e) => setClave(e.target.value)}
          />
          <span className="block text-xs text-tenue">
            Al menos 8 caracteres, con letras y números.
          </span>
        </label>
        <Boton type="submit">Guardar contraseña</Boton>
        {mensaje && <Aviso>{mensaje}</Aviso>}
      </form>
    </Tarjeta>
  )
}
