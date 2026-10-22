import { Inter } from 'next/font/google'

/** Sustituto libre de Halyard: Inter, solo se descarga donde se usa. */
export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--fuente-oryzo',
  display: 'swap',
})
