'use client'

import type { SupabaseClient } from '@supabase/supabase-js'
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react'
import { clienteNube } from './cliente'

export type Usuario = { id: string; correo: string }
export type Rol = 'super_admin' | 'admin' | 'profesional' | 'usuario'

const ROLES: readonly Rol[] = ['super_admin', 'admin', 'profesional', 'usuario']
export const esRol = (v: unknown): v is Rol => ROLES.includes(v as Rol)

type Sesion = {
  /** false = faltan las variables de Supabase: no hay cuentas, todo queda en el dispositivo. */
  disponible: boolean
  cargando: boolean
  usuario: Usuario | null
  /** Rol de la persona; solo sirve para mostrar el menú: lo que puede hacer lo decide la base de datos. */
  rol: Rol | null
  cliente: SupabaseClient | null
}

const Contexto = createContext<Sesion>({
  disponible: false,
  cargando: false,
  usuario: null,
  rol: null,
  cliente: null,
})

export function ProveedorSesion({ children }: { children: ReactNode }) {
  const cliente = useMemo(() => clienteNube(), [])
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [rol, setRol] = useState<Rol | null>(null)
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

  useEffect(() => {
    if (!cliente || !usuario) {
      setRol(null)
      return
    }
    let vigente = true
    cliente
      .from('perfiles')
      .select('rol')
      .eq('id', usuario.id)
      .maybeSingle()
      .then(({ data }) => vigente && setRol(esRol(data?.rol) ? data.rol : 'usuario'))
    return () => {
      vigente = false
    }
  }, [cliente, usuario])

  const valor = useMemo(
    () => ({ disponible: cliente !== null, cargando, usuario, rol, cliente }),
    [cliente, cargando, usuario, rol],
  )
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export const useSesion = () => useContext(Contexto)
