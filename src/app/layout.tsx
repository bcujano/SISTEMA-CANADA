import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { MARCA } from '@/lib/marca'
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
    <html lang="es" className={`${texto.variable} ${titulos.variable}`}>
      <body className="min-h-dvh">
        <header className="border-b border-borde">
          <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <Link
              href="/"
              className="font-display text-lg font-semibold tracking-tight whitespace-nowrap"
            >
              {MARCA}
            </Link>
            <div className="flex items-center gap-1 text-sm">
              <Link
                href="/radar"
                className="hidden rounded-lg px-3 py-2 text-tenue hover:text-tinta sm:inline"
              >
                Rondas
              </Link>
              <Link
                href="/diagnostico"
                className="rounded-lg px-3 py-2 text-tenue hover:text-tinta"
              >
                Caminos
              </Link>
              <Link
                href="/empleadores"
                className="hidden rounded-lg px-3 py-2 text-tenue hover:text-tinta sm:inline"
              >
                Empleadores
              </Link>
              <Link
                href="/mercado"
                className="hidden rounded-lg px-3 py-2 text-tenue hover:text-tinta md:inline"
              >
                Mercado
              </Link>
              <Link
                href="/puntaje"
                className="rounded-lg bg-tinta px-3 py-2 font-semibold whitespace-nowrap text-fondo hover:opacity-90"
              >
                <span className="sm:hidden">Tu puntaje</span>
                <span className="hidden sm:inline">Calcula tu puntaje</span>
              </Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mt-24 border-t border-borde">
          <div className="mx-auto max-w-6xl space-y-2 px-4 py-10 text-xs text-tenue sm:px-6">
            <p>
              {MARCA} es una herramienta de información y organización basada en fuentes oficiales
              del Gobierno de Canadá. No es asesoría migratoria ni representación legal.{' '}
              <Link href="/aviso-legal" className="underline underline-offset-2">
                Aviso legal
              </Link>
            </p>
            <p>No estamos afiliados al Gobierno de Canadá ni a IRCC.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
