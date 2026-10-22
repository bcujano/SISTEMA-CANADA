import { Geist, Geist_Mono } from 'next/font/google'

/** Voz del plano: Geist para texto, Geist Mono para cifras, etiquetas y código. */
export const geist = Geist({
  weight: ['400', '600', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-geist',
  display: 'swap',
})

export const geistMono = Geist_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-geist-mono',
  display: 'swap',
})
