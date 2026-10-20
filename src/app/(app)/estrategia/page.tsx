import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Estrategia } from '@/modulos/estrategia/estrategia'

export const metadata: Metadata = { title: 'Mi estrategia' }

export default function PaginaEstrategia() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Etiqueta>Tu estrategia</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Tu plan de ataque, hecho a tu medida
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Cuéntanos tu historia. El sistema la cruza con las reglas y los datos oficiales, revisa
        todas las puertas, también las poco comunes, y te entrega rutas ordenadas, un tablero de
        tareas y lo que debe validar un profesional.
      </p>
      <div className="mt-10">
        <Estrategia />
      </div>
    </div>
  )
}
