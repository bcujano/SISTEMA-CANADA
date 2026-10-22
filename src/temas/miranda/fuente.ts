import { Bodoni_Moda, Playfair_Display, Pirata_One, Source_Serif_4 } from 'next/font/google'

/** Titulares y banners: Bodoni Moda extranegra, el sustituto libre de la tipografía del diseño. */
export const bodoni = Bodoni_Moda({
  weight: ['800', '900'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-bodoni',
  display: 'swap',
})

/** Secundaria: Playfair Display en 500 (y 900 de respaldo). */
export const playfair = Playfair_Display({
  weight: ['500', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-playfair',
  display: 'swap',
})

/** Cuerpo y navegación: Source Serif 4 en peso 300. */
export const serif = Source_Serif_4({
  weight: '300',
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-serif',
  display: 'swap',
})

/** El destello gótico, una sola vez. */
export const gotica = Pirata_One({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-gotica',
  display: 'swap',
})
