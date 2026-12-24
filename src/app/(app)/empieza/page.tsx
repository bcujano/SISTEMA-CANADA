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
        Cuenta tu historia y completa tu perfil: así tus caminos, tus empleadores y el asistente
        trabajan para tu caso. Cada paso se marca solo cuando lo haces.
      </p>
      <div className="mt-10">
        <Empieza />
      </div>
    </div>
  )
}
