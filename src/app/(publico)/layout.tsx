import Link from 'next/link'
import type { ReactNode } from 'react'
import { MARCA } from '@/lib/marca'
import { EnlaceCuenta } from '@/modulos/cuenta/menu'

/** Marco de las páginas públicas: solo logo y acceso arriba, sin menú, para no distraer de la oferta. */
export default function MarcoPublico({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-borde">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-tight whitespace-nowrap"
          >
            {MARCA}
          </Link>
          <EnlaceCuenta />
        </nav>
      </header>
      <main>{children}</main>
      <footer className="mt-24 border-t border-borde">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-10 text-xs text-tenue sm:px-6">
          <p>
            {MARCA} es una herramienta de información y organización basada en fuentes oficiales del
            Gobierno de Canadá. No es asesoría migratoria ni representación legal.{' '}
            <Link href="/aviso-legal" className="underline underline-offset-2">
              Aviso legal
            </Link>{' '}
            ·{' '}
            <Link href="/privacidad" className="underline underline-offset-2">
              Privacidad
            </Link>
          </p>
          <p>No estamos afiliados al Gobierno de Canadá ni a IRCC.</p>
        </div>
      </footer>
    </>
  )
}
