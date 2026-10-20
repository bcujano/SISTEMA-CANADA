'use client'

import type { SupabaseClient } from '@supabase/supabase-js'
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react'
import { clienteNube } from './cliente'

export type Usuario = { id: string; correo: string }

type Sesion = {
  /** false = faltan las variables de Supabase: no hay cuentas, todo queda en el dispositivo. */
  disponible: boolean
  cargando: boolean
  usuario: Usuario | null
  cliente: SupabaseClient | null
}

const Contexto = createContext<Sesion>({
  disponible: false,
  cargando: false,
  usuario: null,
  cliente: null,
})

export function ProveedorSesion({ children }: { children: ReactNode }) {
  const cliente = useMemo(() => clienteNube(), [])
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [cargando, setCargando] = useState(Boolean(cliente))

  useEffect(() => {
    if (!cliente) return
    const aUsuario = (u: { id: string; email?: string | undefined } | null | undefined) =>
      u ? { id: u.id, correo: u.email ?? '' } : null
    cliente.auth.getSession().then(({ data }) => {
      setUsuario(aUsuario(data.session?.user))
      setCargando(false)
    })
    const { data } = cliente.auth.onAuthStateChange((_evento, sesion) => {
      setUsuario(aUsuario(sesion?.user))
      setCargando(false)
    })
    return () => data.subscription.unsubscribe()
  }, [cliente])

  const valor = useMemo(
    () => ({ disponible: cliente !== null, cargando, usuario, cliente }),
    [cliente, cargando, usuario],
  )
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export const useSesion = () => useContext(Contexto)
