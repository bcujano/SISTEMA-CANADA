import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { PanelConfiguracion } from '@/modulos/admin/panel-configuracion'

export const metadata: Metadata = { title: 'Configuración', robots: { index: false } }

export default function PaginaConfiguracion() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Etiqueta>Equipo</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">Configuración</h1>
      <p className="mt-4 max-w-2xl text-tenue">
        El píxel de Meta, el contacto de soporte y cómo se cobra. Se cambian desde aquí, sin tocar
        código.
      </p>
      <div className="mt-10">
        <PanelConfiguracion />
      </div>
    </div>
  )
}
