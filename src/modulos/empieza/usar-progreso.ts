'use client'

import { useEffect, useMemo, useState } from 'react'
import { type Tarea, tareasDeArranque } from '@/lib/empieza'
import { HISTORIA_INICIAL, leerHistoria } from '@/lib/estrategia/historia'
import type { NombreEvento } from '@/lib/medicion/eventos'
import { registrar } from '@/lib/medicion/registrar'
import { useSesion } from '@/lib/nube/sesion'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import { DIAGNOSTICO_INICIAL, leerPerfil } from '@/lib/perfil-diagnostico'
import { leerProspectos, type Prospecto } from '@/lib/prospectos'

/** Aviso entre pantallas: se armó una estrategia nueva, hay que recontar. */
export const EVENTO_ESTRATEGIA = 'sc:estrategia'

/**
 * El avance de la persona en las tareas de arranque, leído de lo que ya guardó. Lo usan la pantalla
 * «Empieza aquí» y el aviso de «siguiente paso» que acompaña a todas las pantallas.
 */
export function useProgreso(): {
  tareas: Tarea[]
  estado: ReturnType<typeof useGuardadoCuenta>[2]
} {
  const { cliente, usuario } = useSesion()
  const [perfil, , estado] = useGuardadoCuenta('perfil', DIAGNOSTICO_INICIAL, leerPerfil)
  const [lista] = useGuardadoCuenta<Prospecto[]>('prospectos', [], leerProspectos)
  const [historia] = useGuardadoCuenta('historia', HISTORIA_INICIAL, leerHistoria)
  const [estrategias, setEstrategias] = useState(0)

  useEffect(() => {
    if (!cliente || !usuario) return setEstrategias(0)
    const contar = () =>
      cliente
        .from('estrategias')
        .select('id', { count: 'exact', head: true })
        .then(({ count }) => setEstrategias(count ?? 0))
    contar()
    window.addEventListener(EVENTO_ESTRATEGIA, contar)
    return () => window.removeEventListener(EVENTO_ESTRATEGIA, contar)
  }, [cliente, usuario])

  const tareas = useMemo(
    () => tareasDeArranque(perfil, lista, { historia, estrategias }),
    [perfil, lista, historia, estrategias],
  )
  // Cada paso completado se mide una sola vez por navegador, para ver dónde se atora la gente.
  useEffect(() => {
    for (const t of tareas) {
      if (t.hecho) registrar(`paso_${t.id}` as NombreEvento, {}, { unaVez: 'navegador' })
    }
  }, [tareas])

  return { tareas, estado }
}
