import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Asistente } from '@/modulos/asistente/asistente'

export const metadata: Metadata = { title: 'Asistente' }

export default function PaginaAsistente() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Etiqueta>Asistente</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Pregunta lo que sea sobre tu camino
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Revisa tu caso con todos tus datos, busca las puertas obvias y las que nadie te cuenta, y te
        dice el siguiente paso.
      </p>
      <div className="mt-8">
        <Asistente />
      </div>
    </div>
  )
}
