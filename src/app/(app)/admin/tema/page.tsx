import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { ElegirTema } from '@/modulos/admin/tema'

export const metadata: Metadata = { title: 'Diseño', robots: { index: false } }

export default function PaginaTema() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Etiqueta>Equipo</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
        Diseño de la página de inicio
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Elige cuál de los diseños ve la gente al entrar a la página.
      </p>
      <div className="mt-10">
        <ElegirTema />
      </div>
    </div>
  )
}
