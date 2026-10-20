'use client'

import { useEffect, useState } from 'react'

export type Carga<T> = { estado: 'cargando' } | { estado: 'error' } | { estado: 'listo'; datos: T }

/** Lee un archivo de datos oficiales ya procesado (public/datos) desde el navegador. */
export function useDatos<T>(ruta: string): Carga<T> {
  const [carga, setCarga] = useState<Carga<T>>({ estado: 'cargando' })
  useEffect(() => {
    let vigente = true
    fetch(ruta)
      .then((r) => (r.ok ? (r.json() as Promise<T>) : Promise.reject(new Error(String(r.status)))))
      .then((datos) => vigente && setCarga({ estado: 'listo', datos }))
      .catch(() => vigente && setCarga({ estado: 'error' }))
    return () => {
      vigente = false
    }
  }, [ruta])
  return carga
}
