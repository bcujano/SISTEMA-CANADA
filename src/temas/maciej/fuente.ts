import { Inter, JetBrains_Mono } from 'next/font/google'

/** Inter (sustituto de Replica) en un solo peso, y JetBrains Mono para metadatos. */
export const inter = Inter({
  weight: '400',
  subsets: ['latin'],
  variable: '--fuente-maciej',
  display: 'swap',
})

export const mono = JetBrains_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--fuente-maciej-mono',
  display: 'swap',
})
