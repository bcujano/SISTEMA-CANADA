import type { Metadata } from 'next'
import { Etiqueta } from '@/components/ui/primitivos'
import { contactoValido } from '@/lib/ajustes-sitio'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, PROVINCIAS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { CLAVES_AJUSTE, leerAjustes } from '@/server/ajustes'

export const metadata: Metadata = { title: 'Garantía de devolución' }

// Borrador: lo revisa un abogado antes de cobrar (PLAN §6).
export const revalidate = 60

export default async function PaginaGarantia() {
  const contacto = contactoValido((await leerAjustes())[CLAVES_AJUSTE.contacto])
  return (
    <article className="mx-auto max-w-2xl space-y-5 px-4 py-12 text-sm leading-relaxed sm:px-6">
      <Etiqueta>Garantía</Etiqueta>
      <h1 className="font-display text-4xl font-semibold tracking-tight">
        Garantía de devolución de {VENTANA_DIAS} días
      </h1>
      <p>
        Si usas el sistema a fondo durante tus primeros {VENTANA_DIAS} días y aun así no te sirve,
        te devolvemos lo que pagaste. Si no lo usaste, no aplica: la garantía protege a quien
        trabaja, no a quien no abrió la herramienta.
      </p>
      <h2 className="font-display text-xl font-semibold">Qué debe mostrar el sistema</h2>
      <p>Las cuatro condiciones se miden automáticamente con lo que haces dentro de tu cuenta:</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Tu perfil y tu mapa de caminos están completos, sin datos pendientes.</li>
        <li>
          Trabajaste en el sistema al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
        </li>
        <li>
          Contactaste a {CONTACTOS_MIN} empleadores o más. Si tu ocupación tiene menos empleadores
          en los datos oficiales, revisamos tu caso y contactarlos a todos cuenta como cumplido.
        </li>
        <li>Tu lista abarca al menos {PROVINCIAS_MIN} provincias.</li>
      </ol>
      <h2 className="font-display text-xl font-semibold">Qué no cubre</h2>
      <p>
        No garantizamos una visa, una invitación, una oferta de empleo ni un plazo: eso lo deciden
        el Gobierno de Canadá y los empleadores. Tampoco aplica si se detecta información falsa o
        uso indebido de la cuenta.
      </p>
      <h2 className="font-display text-xl font-semibold">Cómo se pide</h2>
      <p>
        Cuando cumples las condiciones, lo ves en tu panel («Empieza») y escribes a{' '}
        {contacto || 'soporte'} dentro de los {VENTANA_DIAS} días siguientes. Una persona del equipo
        revisa tu avance y responde.
      </p>
      <p className="text-xs text-tenue">
        Texto en revisión legal antes del primer cobro. Hoy el acceso es sin cobro.
      </p>
    </article>
  )
}
