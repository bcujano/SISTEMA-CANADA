import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import type { ReactNode } from 'react'
import { pixelValido } from '@/lib/ajustes-sitio'
import { MARCA } from '@/lib/marca'
import { ProveedorSesion } from '@/lib/nube/sesion'
import { SCRIPT_TEMA } from '@/lib/tema'
import { Medicion } from '@/modulos/medicion/medicion'
import { CLAVES_AJUSTE, leerAjustes } from '@/server/ajustes'
import {
  cssDelTema,
  fuentesDelTema,
  leerAjuste,
  temaConAjuste,
  urlGoogleFonts,
} from '@/temas/sistema/css'
import { temaSistemaPorId } from '@/temas/sistema/temas'
import './globals.css'

const texto = Inter({ subsets: ['latin'], variable: '--fuente-texto', display: 'swap' })
const titulos = Fraunces({ subsets: ['latin'], variable: '--fuente-titulos', display: 'swap' })

export const metadata: Metadata = {
  title: { default: `${MARCA} · Tu camino a Canadá`, template: `%s · ${MARCA}` },
  description:
    'Calcula tu puntaje con las reglas oficiales de Canadá, descubre todos tus caminos y prepárate para llegar.',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f6f2' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1013' },
  ],
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const ajustes = await leerAjustes()
  const tema = temaConAjuste(
    temaSistemaPorId(ajustes[CLAVES_AJUSTE.sistema]),
    leerAjuste(ajustes[CLAVES_AJUSTE.ajusteSistema]),
  )
  const fuentes = urlGoogleFonts(fuentesDelTema(tema))
  return (
    // El script del tema cambia `data-theme` antes de pintar: por eso se ignora la diferencia al hidratar.
    <html
      lang="es"
      className={`${texto.variable} ${titulos.variable}`}
      data-tema={tema.id}
      data-modo={tema.modo}
      suppressHydrationWarning
    >
      <head>
        <script>{SCRIPT_TEMA}</script>
        {fuentes && <link rel="stylesheet" href={fuentes} />}
        <style>{cssDelTema(tema)}</style>
      </head>
      <body className="min-h-dvh">
        <ProveedorSesion>
          {children}
          <Medicion
            pixelId={
              pixelValido(ajustes[CLAVES_AJUSTE.pixelMeta]) ||
              pixelValido(process.env.NEXT_PUBLIC_META_PIXEL_ID)
            }
          />
        </ProveedorSesion>
      </body>
    </html>
  )
}
