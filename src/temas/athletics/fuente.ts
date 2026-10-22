import { Cormorant_Garamond, Inter } from 'next/font/google'

/** Serif ligera para titulares y nombres: Cormorant Garamond, peso 300. */
export const cormorant = Cormorant_Garamond({
  weight: '300',
  subsets: ['latin'],
  variable: '--fuente-athletics-serif',
  display: 'swap',
})

/** Texto funcional: Inter 300 y 400. */
export const inter = Inter({
  weight: ['300', '400'],
  subsets: ['latin'],
  variable: '--fuente-athletics-sans',
  display: 'swap',
})
