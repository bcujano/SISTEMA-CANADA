import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Empieza } from '@/modulos/empieza/empieza'

export const metadata: Metadata = { title: 'Empieza aquí' }

export default function PaginaEmpieza() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Etiqueta>Tu plan</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Tu ruta de arranque
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Empieza contando tu historia: con ella el sistema arma tu estrategia y todo lo demás —tus
        caminos, tus empleadores, el asistente— trabaja para tu caso. Cada paso se marca solo cuando
        lo haces.
      </p>
      <div className="mt-10">
        <Empieza />
      </div>
    </div>
  )
}
