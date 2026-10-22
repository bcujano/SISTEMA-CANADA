import { Inter, JetBrains_Mono } from 'next/font/google'

/** Titulares en Inter (sustituto libre de la grotesca de pago), siempre peso 400. */
export const inter = Inter({
  weight: '400',
  subsets: ['latin'],
  variable: '--fuente-atlantic',
  display: 'swap',
})

/** Etiquetas, navegación y cifras pequeñas en mono. */
export const mono = JetBrains_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--fuente-atlantic-mono',
  display: 'swap',
})
