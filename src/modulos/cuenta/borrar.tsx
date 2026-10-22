'use client'

import { useState } from 'react'
import { Aviso, Boton, claseCampo } from '@/components/ui/primitivos'
import { olvidarCasos } from '@/lib/nube/caso'
import { CLAVES_LOCALES } from '@/lib/nube/claves-locales'
import { useSesion } from '@/lib/nube/sesion'

const PALABRA = 'BORRAR'

/** Derecho al borrado: la persona borra su cuenta y todo lo suyo; no se puede deshacer. */
export function BorrarCuenta() {
  const { cliente } = useSesion()
  const [abierto, setAbierto] = useState(false)
  const [texto, setTexto] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [borrando, setBorrando] = useState(false)

  async function borrar() {
    if (!cliente) return
    setBorrando(true)
    setError(null)
    const { error: e } = await cliente.rpc('borrar_mi_cuenta')
    if (e) {
      setBorrando(false)
      return setError(
        'No pudimos borrar tu cuenta ahora. Inténtalo de nuevo o escríbenos para que lo hagamos por ti.',
      )
    }
    await cliente.auth.signOut()
    olvidarCasos()
    try {
      for (const c of CLAVES_LOCALES) localStorage.removeItem(`sc.${c}`)
    } catch {
      // Sin almacenamiento: nada que borrar en este dispositivo.
    }
    window.location.replace('/')
  }

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="text-sm text-tenue underline underline-offset-2"
      >
        Borrar mi cuenta y mis datos
      </button>
    )
  }
  return (
    <div className="space-y-3 rounded-xl border border-borde p-4">
      <p className="font-semibold">¿Borrar tu cuenta?</p>
      <p className="text-sm text-tenue">
        Se borran para siempre tu perfil, tus casos, tu estrategia, tu lista de empleadores y tu uso
        del asistente. No se puede deshacer. Si pagaste, la garantía se atiende por soporte.
      </p>
      {error && <Aviso>{error}</Aviso>}
      <label className="block text-sm" htmlFor="borrar-confirma">
        Escribe <span className="font-semibold">{PALABRA}</span> para confirmar
      </label>
      <input
        id="borrar-confirma"
        className={claseCampo}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        autoComplete="off"
      />
      <div className="flex gap-3">
        <Boton onClick={borrar} disabled={texto.trim() !== PALABRA || borrando}>
          {borrando ? 'Borrando…' : 'Borrar todo'}
        </Boton>
        <Boton variante="secundario" onClick={() => setAbierto(false)} disabled={borrando}>
          Cancelar
        </Boton>
      </div>
    </div>
  )
}
