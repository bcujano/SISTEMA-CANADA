import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Ingresar } from '@/modulos/cuenta/ingresar'

export const metadata: Metadata = { title: 'Ingresar' }

export default function PaginaIngresar() {
  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <Etiqueta>Tu cuenta</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance">
        Guarda tu plan y retómalo donde estés
      </h1>
      <p className="mt-4 text-tenue">
        Con tu cuenta se guardan tu perfil, tus ocupaciones y tu lista de empleadores. Sin
        contraseña: te enviamos un enlace al correo.
      </p>
      <div className="mt-8">
        <Ingresar />
      </div>
    </div>
  )
}
