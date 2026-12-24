import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Prospeccion } from '@/modulos/empleadores/prospeccion'
import { SoloRuta } from '@/modulos/plan/solo-ruta'

export const metadata: Metadata = {
  title: 'Empleadores que contratan del extranjero',
  description:
    'Busca y filtra los empleadores de Canadá que ya recibieron un LMIA positivo, y lleva el seguimiento de a quién contactaste.',
}

export default function PaginaEmpleadores() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Etiqueta>Prospección · datos oficiales de Canadá</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Empleadores que ya contratan del extranjero
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        La lista oficial de empresas que recibieron permiso del Gobierno de Canadá para contratar
        personas de otros países. Filtra por tu ocupación, provincia y ciudad, y lleva el control de
        a quién escribiste.
      </p>
      <div className="mt-10">
        <SoloRuta que="El buscador de empleadores">
          <Prospeccion />
        </SoloRuta>
      </div>
    </div>
  )
}
