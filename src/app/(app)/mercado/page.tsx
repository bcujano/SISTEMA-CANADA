import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Mercado } from '@/modulos/mercado/mercado'
import { SoloRuta } from '@/modulos/plan/solo-ruta'

export const metadata: Metadata = {
  title: 'Mercado laboral de Canadá',
  description:
    'Qué ocupaciones tienen más avisos en el Job Bank de Canadá, en qué provincias y ciudades, y cuánto pagan.',
}

export default function PaginaMercado() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Etiqueta>Mercado laboral · datos oficiales de Canadá</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Dónde hay trabajo para tu ocupación
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Los avisos que el Gobierno de Canadá publica cada mes en su Job Bank, ordenados por
        ocupación, provincia y ciudad, con el salario que ofrecen.
      </p>
      <div className="mt-10">
        <SoloRuta que="El mercado laboral">
          <Mercado />
        </SoloRuta>
      </div>
    </div>
  )
}
