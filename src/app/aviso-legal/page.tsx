import type { Metadata } from 'next'
import { MARCA } from '@/lib/marca'

export const metadata: Metadata = { title: 'Aviso legal' }

// Borrador: lo revisa un abogado de inmigración canadiense antes de cobrar (PLAN §6).
export default function AvisoLegal() {
  return (
    <article className="mx-auto max-w-2xl space-y-5 px-4 py-12 text-sm leading-relaxed sm:px-6">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Aviso legal</h1>
      <p>
        {MARCA} es una herramienta de información y organización. Usa información pública del
        Gobierno de Canadá y la muestra con su fuente y la fecha en que la verificamos.
      </p>
      <p>
        <b>No es asesoría migratoria ni representación legal.</b> En Canadá, solo los abogados, los
        notarios de Quebec, los paralegales autorizados y los consultores regulados por el College
        of Immigration and Citizenship Consultants (RCIC) pueden asesorarte o representarte a cambio
        de un pago. Para una decisión sobre tu caso, consulta a uno de ellos.
      </p>
      <p>
        No llenamos ni enviamos solicitudes por ti y no hablamos con el gobierno en tu nombre. Las
        reglas cambian: antes de enviar cualquier solicitud, confirma la información en el sitio
        oficial de IRCC.
      </p>
      <p>
        Nunca te pediremos que declares algo falso. Dar información falsa en una solicitud puede
        llevar a una prohibición de entrar a Canadá por cinco años.
      </p>
      <p>No estamos afiliados al Gobierno de Canadá ni a IRCC.</p>
    </article>
  )
}
