import { Inter } from 'next/font/google'

/** Sustituto libre de PP Neue Montreal: Inter en 200 (cuerpo), 400 (titulares) y 600 (etiquetas). */
export const inter = Inter({
  subsets: ['latin'],
  weight: ['200', '400', '600'],
  variable: '--fuente-dala',
  display: 'swap',
})
