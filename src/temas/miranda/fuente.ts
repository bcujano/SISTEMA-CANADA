import { Pirata_One, Playfair_Display, Source_Serif_4 } from 'next/font/google'
import localFont from 'next/font/local'

/**
 * Titulares y banners: Bodoni Moda extranegra, el sustituto libre de la tipografía del diseño.
 * Va servida desde el repo (variable 800–900, subconjunto latino: cubre tildes y ñ, licencia OFL)
 * porque `next/font/google` dejó de compilar esta familia en Turbopack (2026-11-12).
 */
export const bodoni = localFont({
  src: './fuentes/bodoni-moda-latin.woff2',
  weight: '800 900',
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
