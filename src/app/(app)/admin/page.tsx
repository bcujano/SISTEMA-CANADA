import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Personas } from '@/modulos/admin/personas'

export const metadata: Metadata = { title: 'Personas', robots: { index: false } }

export default function PaginaAdmin() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Etiqueta>Equipo</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">Personas</h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Quién tiene cuenta y con qué rol. El super administrador puede cambiar roles; el resto del
        equipo solo consulta.
      </p>
      <div className="mt-10">
        <Personas />
      </div>
    </div>
  )
}
