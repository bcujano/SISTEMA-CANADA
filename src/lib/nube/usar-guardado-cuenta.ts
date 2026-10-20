'use client'

import { useEffect, useRef, useState } from 'react'
import { guardarClave, obtenerCaso } from './caso'
import { useSesion } from './sesion'

export type EstadoGuardado = 'local' | 'sincronizando' | 'guardado' | 'error'

const PAUSA_MS = 800

/**
 * Valor que la persona escribe y se conserva: siempre en su dispositivo, y además en su cuenta si
 * inició sesión. Al ingresar por primera vez, lo que ya había escrito sin cuenta se sube a la
 * cuenta; si la cuenta ya tenía datos, esos mandan. `leer` valida lo guardado: un dato viejo o
 * dañado se descarta y queda el valor inicial.
 */
export function useGuardadoCuenta<T>(clave: string, inicial: T, leer: (v: unknown) => T | null) {
  const { cliente, usuario } = useSesion()
  const [valor, setValor] = useState<T>(inicial)
  const [estado, setEstado] = useState<EstadoGuardado>('local')
  const [hidratado, setHidratado] = useState(false)
  const [casoId, setCasoId] = useState<string | null>(null)
  const valorRef = useRef(valor)
  valorRef.current = valor
  // El valor inicial es una constante: no debe reiniciar la sincronización cuando cambia de identidad.
  const inicialRef = useRef(inicial)
  const claveLocal = `sc.${clave}`

  // 1. Lo que hay en el dispositivo.
  useEffect(() => {
    try {
      const crudo = localStorage.getItem(claveLocal)
      const v = crudo ? leer(JSON.parse(crudo)) : null
      if (v !== null) setValor(v)
    } catch {
      // Sin almacenamiento (modo privado): la pantalla funciona igual, sin recordar.
    }
    setHidratado(true)
  }, [claveLocal, leer])

  // 2. Lo que hay en la cuenta, al iniciar sesión.
  useEffect(() => {
    if (!hidratado || !cliente || !usuario) {
      setCasoId(null)
      setEstado('local')
      return
    }
    let vigente = true
    setEstado('sincronizando')
    obtenerCaso(cliente, usuario.id)
      .then((caso) => {
        if (!vigente) return
        const remoto = leer(caso.datos[clave])
        if (remoto !== null) setValor(remoto)
        else if (JSON.stringify(valorRef.current) !== JSON.stringify(inicialRef.current)) {
          guardarClave(cliente, caso.id, clave, valorRef.current).catch(() => setEstado('error'))
        }
        setCasoId(caso.id)
        setEstado('guardado')
      })
      .catch(() => vigente && setEstado('error'))
    return () => {
      vigente = false
    }
  }, [hidratado, cliente, usuario, clave, leer])

  // 3. Cada cambio: al dispositivo y, con un respiro, a la cuenta.
  const primero = useRef(true)
  useEffect(() => {
    if (!hidratado) return
    try {
      localStorage.setItem(claveLocal, JSON.stringify(valor))
    } catch {
      // Ver arriba.
    }
    if (primero.current) {
      primero.current = false
      return
    }
    if (!cliente || !casoId) return
    setEstado('sincronizando')
    const t = setTimeout(() => {
      guardarClave(cliente, casoId, clave, valor)
        .then(() => setEstado('guardado'))
        .catch(() => setEstado('error'))
    }, PAUSA_MS)
    return () => clearTimeout(t)
  }, [valor, hidratado, claveLocal, cliente, casoId, clave])

  return [valor, setValor, estado] as const
}
