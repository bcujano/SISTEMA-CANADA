import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Cuenta } from '@/modulos/cuenta/cuenta'

export const metadata: Metadata = { title: 'Mi cuenta', robots: { index: false } }

export default function PaginaCuenta() {
  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <Etiqueta>Mi cuenta</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">Tu cuenta</h1>
      <div className="mt-8">
        <Cuenta />
      </div>
    </div>
  )
}
