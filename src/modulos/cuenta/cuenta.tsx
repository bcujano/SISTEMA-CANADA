'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Boton, Tarjeta } from '@/components/ui/primitivos'
import { fechaLarga } from '@/lib/formato'
import { olvidarCasos } from '@/lib/nube/caso'
import { CLAVES_LOCALES } from '@/lib/nube/claves-locales'
import { type Rol, useSesion } from '@/lib/nube/sesion'
import { BorrarCuenta } from './borrar'

const NOMBRE_ROL: Record<Rol, string> = {
  super_admin: 'Super administrador',
  admin: 'Administrador',
  profesional: 'Profesional aliado',
  usuario: 'Usuario',
}

const NOMBRE_PLAN: Record<string, string> = { explorar: 'Explorar', ruta: 'Ruta' }

export function Cuenta() {
  const { disponible, cliente, usuario, rol, cargando } = useSesion()
  const [plan, setPlan] = useState<string | null>(null)
  const [contacto, setContacto] = useState(process.env.NEXT_PUBLIC_CONTACTO ?? '')

  useEffect(() => {
    if (!cliente) return
    cliente
      .from('ajustes_sitio')
      .select('valor')
      .eq('clave', 'contacto_soporte')
      .maybeSingle()
      .then(({ data }) => {
        if (data?.valor) setContacto(String(data.valor))
      })
  }, [cliente])

  useEffect(() => {
    if (!cliente || !usuario) return
    cliente
      .from('suscripciones')
      .select('plan, origen, vence_en')
      .eq('usuario_id', usuario.id)
      .maybeSingle()
      .then(({ data }) => {
        const nombre = NOMBRE_PLAN[data?.plan ?? 'explorar'] ?? 'Explorar'
        const vence = data?.vence_en
          ? ` · vigente hasta el ${fechaLarga(String(data.vence_en).slice(0, 10))}`
          : ''
        setPlan(
          data?.origen === 'invitado' ? `${nombre} (invitación, sin cobro)` : `${nombre}${vence}`,
        )
      })
  }, [cliente, usuario])

  if (!disponible) return null
  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario) {
    return (
      <Tarjeta className="space-y-3">
        <p className="font-display text-xl font-semibold">No has ingresado</p>
        <Link href="/ingresar" className="text-sm font-semibold text-acento underline">
          Ingresar o crear cuenta
        </Link>
      </Tarjeta>
    )
  }

  async function salir() {
    await cliente?.auth.signOut()
    olvidarCasos()
    try {
      for (const c of CLAVES_LOCALES) localStorage.removeItem(`sc.${c}`)
    } catch {
      // Sin almacenamiento: nada que borrar.
    }
    window.location.replace('/')
  }

  return (
    <Tarjeta className="space-y-4">
      <div>
        <p className="etiqueta">Sesión iniciada</p>
        <p className="mt-1 font-display text-xl font-semibold break-all">{usuario.correo}</p>
        {rol && <p className="mt-1 text-sm text-tenue">Rol: {NOMBRE_ROL[rol]}</p>}
        {plan && <p className="text-sm text-tenue">Plan: {plan}</p>}
        {contacto && (
          <p className="text-sm text-tenue">
            Soporte y garantía: <span className="break-all">{contacto}</span>
          </p>
        )}
      </div>
      <p className="text-sm text-tenue">
        Tu perfil, tus ocupaciones y tu lista de empleadores se guardan en tu cuenta. Al salir se
        borran de este dispositivo y vuelven al ingresar.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/pagar"
          className="inline-flex min-h-11 items-center rounded-xl bg-acento px-5 text-sm font-semibold text-acento-tinta"
        >
          Pagar o renovar mi plan
        </Link>
        <Link
          href="/cuenta/clave"
          className="inline-flex min-h-11 items-center rounded-xl border border-borde px-5 text-sm font-semibold hover:bg-superficie-2"
        >
          Cambiar contraseña
        </Link>
        <Boton variante="secundario" onClick={salir}>
          Cerrar sesión
        </Boton>
      </div>
      <BorrarCuenta />
    </Tarjeta>
  )
}
