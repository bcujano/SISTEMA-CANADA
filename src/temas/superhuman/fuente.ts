import { Caveat, Inter } from 'next/font/google'

/**
 * Inter variable como sustituto libre de Super Sans VF: sin `weight` se descarga el eje 'wght' completo,
 * así que el peso 460 de los titulares es real. Caveat solo para el garabato manuscrito.
 */
export const inter = Inter({
  subsets: ['latin'],
  variable: '--fuente-super',
  display: 'swap',
})

export const caveat = Caveat({
  subsets: ['latin'],
  variable: '--fuente-garabato',
  display: 'swap',
})
