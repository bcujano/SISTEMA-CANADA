import { Changa_One } from 'next/font/google'

/** Única tipografía de títulos del diseño: Changa One, un solo peso. Solo se descarga donde se usa. */
export const changa = Changa_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--fuente-changa',
  display: 'swap',
})
