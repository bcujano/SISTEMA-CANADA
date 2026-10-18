import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { Calculadora } from '@/modulos/puntaje/calculadora'
import { leerRondas } from '@/server/rondas'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Calcula tu puntaje',
  description:
    'Tu puntaje de Express Entry con las tablas oficiales, la cuenta completa y qué mejorar.',
}

export default async function PaginaPuntaje() {
  const lectura = await leerRondas()
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Etiqueta>Gratis · sin crear cuenta</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Calcula tu puntaje de Express Entry
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Con las tablas oficiales de Canadá. Te mostramos la cuenta, cómo te va frente a las últimas
        rondas y qué subir primero. Lo que escribes se queda en tu dispositivo.
      </p>
      <div className="mt-10">
        <Calculadora rondas={lectura.ok ? lectura.rondas : []} />
      </div>
    </div>
  )
}
