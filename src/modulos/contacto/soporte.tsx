'use client'

import { useEffect, useState } from 'react'
import { contactoValido } from '@/lib/ajustes-sitio'
import { useSesion } from '@/lib/nube/sesion'

/** Correo de soporte: el que el equipo configuró en la app o, si no hay, el del despliegue. */
export function useContacto() {
  const { cliente } = useSesion()
  const [contacto, setContacto] = useState(contactoValido(process.env.NEXT_PUBLIC_CONTACTO))

  useEffect(() => {
    if (!cliente) return
    cliente
      .from('ajustes_sitio')
      .select('valor')
      .eq('clave', 'contacto_soporte')
      .maybeSingle()
      .then(({ data }) => {
        const valido = contactoValido(data?.valor ? String(data.valor) : '')
        if (valido) setContacto(valido)
      })
  }, [cliente])

  return contacto
}

/** «Hablar con una persona»: solo se ofrece un canal que existe. */
export function HablarConPersona() {
  const contacto = useContacto()
  if (!contacto) {
    return <span>Todavía no hay un canal de soporte activo para hablar con una persona.</span>
  }
  return (
    <span>
      Si prefieres hablar con una persona, escribe a{' '}
      <a href={`mailto:${contacto}`} className="break-all underline">
        {contacto}
      </a>
      .
    </span>
  )
}
