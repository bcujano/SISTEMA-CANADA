import { Inter_Tight, JetBrains_Mono, Rock_Salt } from 'next/font/google'

/** Titulares: Inter Tight 700 (sustituto de Helvetica Neue), siempre en mayúsculas. */
export const interTight = Inter_Tight({
  weight: ['400', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-tight',
  display: 'swap',
})

export const jetbrains = JetBrains_Mono({
  weight: ['400', '500'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-jb',
  display: 'swap',
})

/** Solo para la única anotación manuscrita de la página. */
export const rockSalt = Rock_Salt({
  weight: '400',
  subsets: ['latin'],
  variable: '--fuente-mano',
  display: 'swap',
})
