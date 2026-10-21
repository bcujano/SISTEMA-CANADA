import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import type { ReactNode } from 'react'
import { MARCA } from '@/lib/marca'
import { ProveedorSesion } from '@/lib/nube/sesion'
import { SCRIPT_TEMA } from '@/lib/tema'
import { Medicion } from '@/modulos/medicion/medicion'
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // El script del tema cambia `data-theme` antes de pintar: por eso se ignora la diferencia al hidratar.
    <html lang="es" className={`${texto.variable} ${titulos.variable}`} suppressHydrationWarning>
      <head>
        <script>{SCRIPT_TEMA}</script>
      </head>
      <body className="min-h-dvh">
        <ProveedorSesion>
          {children}
          <Medicion />
        </ProveedorSesion>
      </body>
    </html>
  )
}
