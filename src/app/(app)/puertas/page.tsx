import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Puertas } from '@/modulos/puertas/puertas'

export const metadata: Metadata = { title: 'Todas tus puertas' }

export default function PaginaPuertas() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Etiqueta>Todas tus puertas</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Ninguna vía se queda sin revisar
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Residencia, trabajo, tratados, estudio, familia, asilo, medidas humanitarias y segundas
        oportunidades: todas leídas contra tu caso, también las cerradas, para que nadie te venda
        una puerta que no existe.
      </p>
      <div className="mt-10">
        <Puertas />
      </div>
    </div>
  )
}
