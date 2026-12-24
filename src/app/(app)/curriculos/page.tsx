import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Curriculos } from '@/modulos/curriculos/curriculos'
import { SoloRuta } from '@/modulos/plan/solo-ruta'

export const metadata: Metadata = { title: 'Mis currículos' }

export default function PaginaCurriculos() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="print:hidden">
        <Etiqueta>Currículos</Etiqueta>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Un historial, varios perfiles
        </h1>
        <p className="mt-4 max-w-2xl text-tenue">
          Tu experiencia real abre más puertas de las que crees. Desármala en varios currículos,
          cada uno apuntando a una ocupación distinta, todos verdaderos y coherentes entre sí.
        </p>
      </div>
      <div className="mt-10">
        <SoloRuta que="Tus currículos por perfil">
          <Curriculos />
        </SoloRuta>
      </div>
    </div>
  )
}
