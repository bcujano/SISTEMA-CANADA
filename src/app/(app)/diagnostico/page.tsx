import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Diagnostico } from '@/modulos/diagnostico/diagnostico'

export const metadata: Metadata = {
  title: 'Tus caminos a Canadá',
  description:
    'Qué vías de residencia y permisos se abren para tu perfil, requisito por requisito, con las reglas oficiales.',
}

export default function PaginaDiagnostico() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Etiqueta>Gratis · sin crear cuenta</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Encuentra todos tus caminos a Canadá
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Revisamos cada vía con sus requisitos oficiales: lo que ya cumples, lo que te falta y el
        paso que más caminos te abre. Sirve también si no tienes título ni inglés. Lo que escribes
        se queda en tu dispositivo.
      </p>
      <div className="mt-10">
        <Diagnostico />
      </div>
    </div>
  )
}
