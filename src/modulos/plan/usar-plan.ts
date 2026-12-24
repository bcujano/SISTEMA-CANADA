'use client'

import { useEffect, useState } from 'react'
import { puedeUsarAsistente } from '@/lib/asistente/acceso'
import { useSesion } from '@/lib/nube/sesion'

export type EstadoPlan = 'cargando' | 'ruta' | 'sin_plan' | 'sin_sesion'

/**
 * ¿La persona tiene las funciones del plan Ruta? Sin cuentas configuradas (desarrollo) todo queda
 * abierto. Esto solo decide qué se muestra: las funciones con IA se vuelven a comprobar en el servidor.
 */
export function usePlan(): EstadoPlan {
  const { disponible, cliente, usuario, rol, cargando } = useSesion()
  const [ruta, setRuta] = useState<{ usuario: string; tiene: boolean } | null>(null)

  useEffect(() => {
    if (!cliente || !usuario || !rol) return
    let vigente = true
    cliente
      .from('suscripciones')
      .select('plan, vence_en')
      .eq('usuario_id', usuario.id)
      .maybeSingle()
      .then(({ data }) => {
        const hoy = new Date().toISOString().slice(0, 10)
        if (vigente) setRuta({ usuario: usuario.id, tiene: puedeUsarAsistente(rol, data, hoy) })
      })
    return () => {
      vigente = false
    }
  }, [cliente, usuario, rol])

  if (!disponible) return 'ruta'
  if (cargando) return 'cargando'
  if (!usuario) return 'sin_sesion'
  if (ruta?.usuario !== usuario.id) return 'cargando'
  return ruta.tiene ? 'ruta' : 'sin_plan'
}
