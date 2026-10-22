import type { Metadata } from 'next'
import { datosLanding } from '@/server/datos-landing'
import { landingDeTema } from '@/temas/landing-de-tema'
import { cssDelTema, fuentesDelTema, urlGoogleFonts } from '@/temas/sistema/css'
import { temaSistemaPorId } from '@/temas/sistema/temas'

export const metadata: Metadata = {
  title: 'Vista previa de diseño',
  robots: { index: false, follow: false },
}

/** Muestra un diseño completo (tema y página de inicio) sin activarlo, para compararlos. No aparece en buscadores. */
export default async function VistaPrevia({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const tema = temaSistemaPorId(id)
  const fuentes = urlGoogleFonts(fuentesDelTema(tema))
  return (
    <>
      {fuentes && <link rel="stylesheet" href={fuentes} />}
      <style>{cssDelTema(tema).replaceAll(`[data-tema=${tema.id}]`, '[data-tema]')}</style>
      {landingDeTema(tema, await datosLanding())}
    </>
  )
}
