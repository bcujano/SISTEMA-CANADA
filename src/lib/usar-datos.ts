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

/** Valor guardado en el navegador de la persona; si no hay o está dañado, usa el inicial. */
export function useGuardado<T>(clave: string, inicial: T, valido: (v: unknown) => v is T) {
  const [valor, setValor] = useState<T>(inicial)
  const [listo, setListo] = useState(false)
  useEffect(() => {
    try {
      const crudo = localStorage.getItem(clave)
      const v: unknown = crudo ? JSON.parse(crudo) : undefined
      if (valido(v)) setValor(v)
    } catch {
      // Sin almacenamiento (modo privado): la pantalla funciona igual, sin recordar.
    }
    setListo(true)
  }, [clave, valido])
  useEffect(() => {
    if (!listo) return
    try {
      localStorage.setItem(clave, JSON.stringify(valor))
    } catch {
      // Ver arriba.
    }
  }, [clave, valor, listo])
  return [valor, setValor] as const
}
