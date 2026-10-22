import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'

export const grotesk = Space_Grotesk({
  weight: ['500'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-grotesk',
  display: 'swap',
})
export const inter = Inter({
  weight: ['400', '500'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-inter',
  display: 'swap',
})
export const mono = JetBrains_Mono({
  weight: ['400', '500'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-mono',
  display: 'swap',
})
