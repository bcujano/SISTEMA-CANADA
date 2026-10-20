'use client'

import Link from 'next/link'
import { Boton, Tarjeta } from '@/components/ui/primitivos'
import { olvidarCasos } from '@/lib/nube/caso'
import { useSesion } from '@/lib/nube/sesion'

/** Claves que este sistema guarda en el dispositivo; se borran al salir para no dejar datos en un equipo ajeno. */
const CLAVES_LOCALES = ['perfil', 'ocupaciones', 'prospectos', 'consentimiento']

export function Cuenta() {
  const { disponible, cliente, usuario, cargando } = useSesion()
  if (!disponible) return null
  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario) {
    return (
      <Tarjeta className="space-y-3">
        <p className="font-display text-xl font-semibold">No has ingresado</p>
        <Link href="/ingresar" className="text-sm font-semibold text-acento underline">
          Ingresar con mi correo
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
        <p className="mt-1 font-display text-xl font-semibold">{usuario.correo}</p>
      </div>
      <p className="text-sm text-tenue">
        Tu perfil, tus ocupaciones y tu lista de empleadores se guardan en tu cuenta. Al salir se
        borran de este dispositivo y vuelven al ingresar.
      </p>
      <Boton variante="secundario" onClick={salir}>
        Cerrar sesión
      </Boton>
    </Tarjeta>
  )
}
