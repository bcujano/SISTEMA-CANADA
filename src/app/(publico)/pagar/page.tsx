import type { Metadata } from 'next'
import { Enlace, Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { contactoValido, enlacePagoValido } from '@/lib/ajustes-sitio'
import { PLANES } from '@/lib/planes'
import { CLAVES_AJUSTE, leerAjustes } from '@/server/ajustes'

export const metadata: Metadata = { title: 'Pagar tu plan' }
export const revalidate = 60

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

/** Cómo pagar: botón de Payphone y/o datos de transferencia, según lo que el equipo haya configurado. */
export default async function PaginaPagar() {
  const a = await leerAjustes()
  const payphone = enlacePagoValido(a[CLAVES_AJUSTE.pagoPayphone])
  const transferencia = (a[CLAVES_AJUSTE.pagoTransferencia] ?? '').trim()
  const contacto = contactoValido(a[CLAVES_AJUSTE.contacto])
  const ruta = PLANES.find((p) => p.id === 'ruta')
  return (
    <article className="mx-auto max-w-2xl space-y-6 px-4 py-12 sm:px-6">
      <Etiqueta>Pagar</Etiqueta>
      <h1 className="font-display text-4xl font-semibold tracking-tight">Activa tu plan Ruta</h1>
      {ruta && (
        <p className="text-tenue">
          {usd(ruta.anual)} al año (≈ {usd(ruta.anual / 365)} al día) o {usd(ruta.mensual)} al mes.
          Incluye la garantía de devolución de 14 días.
        </p>
      )}

      {payphone && (
        <Tarjeta className="space-y-3">
          <h2 className="font-display text-xl font-semibold">Con tarjeta, por Payphone</h2>
          <p className="text-sm text-tenue">Pagas en la página segura de Payphone.</p>
          <Enlace
            href={payphone}
            target="_blank"
            rel="noopener noreferrer"
            data-evento="clic_cta:pagar_payphone"
          >
            Pagar con Payphone
          </Enlace>
        </Tarjeta>
      )}

      {transferencia && (
        <Tarjeta className="space-y-3">
          <h2 className="font-display text-xl font-semibold">Por transferencia</h2>
          <p className="text-sm whitespace-pre-line">{transferencia}</p>
        </Tarjeta>
      )}

      {!payphone && !transferencia && (
        <Tarjeta>
          <p className="text-sm">
            El pago se coordina directamente con nosotros
            {contacto ? `: escríbenos a ${contacto}.` : '. Escríbenos desde tu invitación.'}
          </p>
        </Tarjeta>
      )}

      <p className="text-sm text-tenue">
        Después de pagar, envía tu comprobante{contacto ? ` a ${contacto}` : ''} con el correo de tu
        cuenta. Activamos tu plan en cuanto lo recibimos. La factura se emite como asesoría.
      </p>
    </article>
  )
}
