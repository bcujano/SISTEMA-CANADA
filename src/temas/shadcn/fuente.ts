import { Geist } from 'next/font/google'

/** Geist en los pesos 400, 500 y 600: la tipografía única del diseño. */
export const geist = Geist({
  weight: ['400', '500', '600'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-geist',
  display: 'swap',
})
