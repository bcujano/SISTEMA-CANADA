import type { ReactNode } from 'react'
import { SiguientePaso } from '@/modulos/empieza/siguiente-paso'
import { BarraLateral } from '@/modulos/shell/barra-lateral'

/** Marco de la aplicación: barra lateral a la izquierda y el contenido a su derecha. */
export default function MarcoApp({ children }: { children: ReactNode }) {
  return (
    <>
      <BarraLateral />
      <div className="lg:pl-52 print:pl-0">
        <SiguientePaso />
        <main>{children}</main>
        <footer className="mt-16 border-t border-borde">
          <p className="mx-auto max-w-6xl px-4 py-8 text-xs text-tenue sm:px-6">
            Herramienta de información y organización basada en fuentes oficiales del Gobierno de
            Canadá. No es asesoría migratoria ni representación legal.
          </p>
        </footer>
      </div>
    </>
  )
}
