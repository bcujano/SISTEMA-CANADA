import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { PanelTemas } from '@/modulos/admin/panel-temas'

export const metadata: Metadata = { title: 'Diseño', robots: { index: false } }

export default function PaginaTema() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Etiqueta>Equipo</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">Diseño</h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Elige cómo se ve todo el sistema, ajústalo a tu gusto y decide qué página de inicio ve la
        gente.
      </p>
      <div className="mt-10">
        <PanelTemas />
      </div>
    </div>
  )
}
