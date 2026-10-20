'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Aviso, Boton, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { useSesion } from '@/lib/nube/sesion'
import { VERSION_PRIVACIDAD } from '@/lib/privacidad'

/**
 * Ingreso sin contraseña: la persona escribe su correo y recibe un enlace. Al aceptar el aviso de
 * privacidad queda registrada la versión del texto; el registro se completa al volver del enlace.
 */
export function Ingresar() {
  const { disponible, cliente, usuario, cargando } = useSesion()
  const [correo, setCorreo] = useState('')
  const [acepta, setAcepta] = useState(false)
  const [estado, setEstado] = useState<'libre' | 'enviando' | 'enviado' | 'error'>('libre')

  if (!disponible) {
    return (
      <Aviso>
        Las cuentas todavía no están activas en este sitio. Puedes usar todo igual: lo que escribes
        se queda en tu dispositivo.
      </Aviso>
    )
  }
  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (usuario) {
    return (
      <Tarjeta className="space-y-3">
        <p className="font-display text-xl font-semibold">Ya ingresaste</p>
        <p className="text-sm text-tenue">Sesión iniciada como {usuario.correo}.</p>
        <Link href="/cuenta" className="text-sm font-semibold text-acento underline">
          Ir a mi cuenta
        </Link>
      </Tarjeta>
    )
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    if (!cliente || !acepta) return
    setEstado('enviando')
    try {
      localStorage.setItem('sc.consentimiento', VERSION_PRIVACIDAD)
    } catch {
      // Sin almacenamiento: el consentimiento se pedirá de nuevo al volver.
    }
    const { error } = await cliente.auth.signInWithOtp({
      email: correo.trim(),
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    })
    setEstado(error ? 'error' : 'enviado')
  }

  if (estado === 'enviado') {
    return (
      <Aviso tono="ok">
        Te enviamos un enlace a <strong>{correo}</strong>. Ábrelo en este mismo dispositivo para
        entrar. Si no llega en unos minutos, revisa la carpeta de spam.
      </Aviso>
    )
  }

  return (
    <Tarjeta>
      <form onSubmit={enviar} className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">Tu correo</span>
          <input
            type="email"
            required
            autoComplete="email"
            className={claseCampo}
            value={correo}
            placeholder="nombre@correo.com"
            onChange={(e) => setCorreo(e.target.value)}
          />
        </label>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={acepta}
            onChange={(e) => setAcepta(e.target.checked)}
            className="mt-1 size-4 accent-[var(--acento)]"
          />
          <span>
            Acepto que guarden los datos que escribo para armar mi plan, según el{' '}
            <Link href="/privacidad" className="underline underline-offset-2">
              aviso de privacidad
            </Link>
            .
          </span>
        </label>
        <Boton type="submit" disabled={!acepta || estado === 'enviando'}>
          {estado === 'enviando' ? 'Enviando…' : 'Enviarme el enlace'}
        </Boton>
        {estado === 'error' && (
          <Aviso>
            No pudimos enviar el enlace. Revisa el correo e intenta de nuevo en unos minutos.
          </Aviso>
        )}
        <p className="text-xs text-tenue">
          Sin contraseña: te mandamos un enlace de un solo uso. Es gratis.
        </p>
      </form>
    </Tarjeta>
  )
}
