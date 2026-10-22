import { DM_Sans } from 'next/font/google'

/** DM Sans (variable) como sustituto libre de Matter: pesos 400 para cuerpo y 500 para titulares. */
export const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--fuente-auros',
  display: 'swap',
})
