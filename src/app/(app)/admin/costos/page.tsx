import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { PanelCostos } from '@/modulos/admin/panel-costos'

export const metadata: Metadata = { title: 'Costos', robots: { index: false } }

export default function PaginaCostos() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Etiqueta>Equipo</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">Costos</h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Lo que cuesta el asistente por persona, para saber tu margen real en cada plan.
      </p>
      <div className="mt-10">
        <PanelCostos />
      </div>
    </div>
  )
}
