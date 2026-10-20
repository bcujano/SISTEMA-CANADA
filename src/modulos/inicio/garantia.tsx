import Link from 'next/link'
import { Enlace, Etiqueta } from '@/components/ui/primitivos'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'

/** La garantía en lenguaje de cliente: honesta y exigente, para quien de verdad trabaja. */
export function Garantia() {
  return (
    <section className="grid gap-8 rounded-3xl border border-borde bg-superficie p-8 sm:p-12 lg:grid-cols-2">
      <div>
        <Etiqueta>Garantía de {VENTANA_DIAS} días</Etiqueta>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance">
          Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
        </h2>
        <p className="mt-4 text-sm text-tenue">
          No es una garantía de visa: nadie puede prometerla. Es una garantía de que la herramienta
          funciona cuando la usas a fondo.
        </p>
      </div>
      <div>
        <p className="text-sm font-semibold">Para pedirla, el sistema debe mostrar que:</p>
        <ul className="mt-3 space-y-2 text-sm">
          <li>• Completaste tu perfil y tu mapa, sin datos pendientes.</li>
          <li>
            • Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
          </li>
          <li>• Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Enlace href="/garantia" variante="secundario">
            Leer las condiciones
          </Enlace>
          <Link href="/como-usar" className="text-sm font-semibold underline underline-offset-2">
            Cómo usar el sistema
          </Link>
        </div>
      </div>
    </section>
  )
}
