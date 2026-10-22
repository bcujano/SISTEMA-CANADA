import { Anton, DM_Sans, Space_Mono } from 'next/font/google'

export const anton = Anton({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-anton',
  display: 'swap',
})

export const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-mono-papeles',
  display: 'swap',
})

export const dmSans = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--fuente-dm-papeles',
  display: 'swap',
})
