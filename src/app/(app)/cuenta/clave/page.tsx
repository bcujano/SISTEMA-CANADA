import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { NuevaClave } from '@/modulos/cuenta/nueva-clave'

export const metadata: Metadata = { title: 'Cambiar contraseña', robots: { index: false } }

export default function PaginaClave() {
  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <Etiqueta>Mi cuenta</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
        Cambiar contraseña
      </h1>
      <div className="mt-8">
        <NuevaClave />
      </div>
    </div>
  )
}
