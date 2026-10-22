import { Anton, DM_Sans } from 'next/font/google'

/** Titulares: Anton, el sustituto libre de la condensada ultranegrita del diseño. */
export const anton = Anton({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-anton',
  display: 'swap',
})

/** Cuerpo e interfaz: DM Sans en peso 500, siempre. */
export const dmSans = DM_Sans({
  weight: '500',
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-dmsans',
  display: 'swap',
})
