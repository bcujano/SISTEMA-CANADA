import type { Metadata } from 'next'
import { datosLanding } from '@/server/datos-landing'
import { temaPorId } from '@/temas/registro'

export const metadata: Metadata = {
  title: 'Vista previa de diseño',
  robots: { index: false, follow: false },
}

/** Muestra un diseño sin activarlo, para compararlos. No aparece en buscadores. */
export default async function VistaPrevia({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { Landing } = temaPorId(id)
  return <Landing datos={await datosLanding()} />
}
