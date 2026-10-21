import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Embudo } from '@/modulos/admin/embudo'

export const metadata: Metadata = { title: 'Embudo', robots: { index: false } }

export default function PaginaEmbudo() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Etiqueta>Equipo</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">Embudo de ventas</h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Cuánta gente llega, se registra, cuenta su historia y arma su estrategia, y de qué anuncio
        viene.
      </p>
      <div className="mt-10">
        <Embudo />
      </div>
    </div>
  )
}
