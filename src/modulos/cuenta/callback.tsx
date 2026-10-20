'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Aviso } from '@/components/ui/primitivos'
import { registrarConsentimiento } from '@/lib/nube/caso'
import { useSesion } from '@/lib/nube/sesion'
import { VERSION_PRIVACIDAD } from '@/lib/privacidad'

/** Vuelta desde el enlace del correo: intercambia el código por la sesión y registra el consentimiento. */
export function Callback() {
  const { cliente } = useSesion()
  const [estado, setEstado] = useState<'trabajando' | 'listo' | 'error'>('trabajando')

  useEffect(() => {
    if (!cliente) return
    const parametros = new URL(window.location.href).searchParams
    const codigo = parametros.get('code')
    ;(async () => {
      try {
        if (codigo) {
          const { error } = await cliente.auth.exchangeCodeForSession(codigo)
          if (error) throw error
        }
        const { data } = await cliente.auth.getUser()
        if (!data.user) throw new Error('sin sesión')
        // Solo se registra si la persona aceptó el aviso en este dispositivo.
        if (localStorage.getItem('sc.consentimiento') === VERSION_PRIVACIDAD) {
          await registrarConsentimiento(cliente, data.user.id, VERSION_PRIVACIDAD)
        }
        setEstado('listo')
        window.location.replace('/cuenta')
      } catch {
        setEstado('error')
      }
    })()
  }, [cliente])

  if (estado === 'error') {
    return (
      <Aviso>
        El enlace venció o ya se usó.{' '}
        <Link href="/ingresar" className="underline">
          Pide uno nuevo
        </Link>
        . Ábrelo en el mismo dispositivo y navegador donde lo pediste.
      </Aviso>
    )
  }
  return <p className="text-sm text-tenue">Entrando a tu cuenta…</p>
}
