'use client'

import { useEffect, useState } from 'react'
import { Aviso, Boton, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { contactoValido, enlacePagoValido, pixelValido, precioValido } from '@/lib/ajustes-sitio'
import { useSesion } from '@/lib/nube/sesion'
import { CLAVES_AJUSTE } from '@/server/claves-ajuste'

type Campos = {
  pixel: string
  contacto: string
  payphone: string
  transferencia: string
  precioEntrada: string
  precioSalida: string
}
const VACIO: Campos = {
  pixel: '',
  contacto: '',
  payphone: '',
  transferencia: '',
  precioEntrada: '',
  precioSalida: '',
}

/** Configuración del negocio que el super administrador cambia sin tocar código: píxel, soporte y cobro. */
export function PanelConfiguracion() {
  const { cliente, usuario, rol, cargando } = useSesion()
  const [c, setC] = useState<Campos>(VACIO)
  const [mensaje, setMensaje] = useState<{ tono: 'ok' | 'aviso'; texto: string } | null>(null)
  const [guardando, setGuardando] = useState(false)
  const esSuper = rol === 'super_admin'

  useEffect(() => {
    if (!cliente) return
    cliente
      .from('ajustes_sitio')
      .select('clave, valor')
      .in('clave', [
        CLAVES_AJUSTE.pixelMeta,
        CLAVES_AJUSTE.contacto,
        CLAVES_AJUSTE.pagoPayphone,
        CLAVES_AJUSTE.pagoTransferencia,
        CLAVES_AJUSTE.precioIaEntrada,
        CLAVES_AJUSTE.precioIaSalida,
      ])
      .then(({ data }) => {
        const v = (k: string) => String(data?.find((f) => f.clave === k)?.valor ?? '')
        setC({
          pixel: v(CLAVES_AJUSTE.pixelMeta),
          contacto: v(CLAVES_AJUSTE.contacto),
          payphone: v(CLAVES_AJUSTE.pagoPayphone),
          transferencia: v(CLAVES_AJUSTE.pagoTransferencia),
          precioEntrada: v(CLAVES_AJUSTE.precioIaEntrada),
          precioSalida: v(CLAVES_AJUSTE.precioIaSalida),
        })
      })
  }, [cliente])

  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario || (rol !== 'super_admin' && rol !== 'admin')) {
    return <Aviso>Esta sección es solo para el equipo.</Aviso>
  }

  async function guardar() {
    if (!cliente) return
    const limpio: Campos = {
      pixel: pixelValido(c.pixel),
      contacto: contactoValido(c.contacto),
      payphone: enlacePagoValido(c.payphone),
      transferencia: c.transferencia.trim().slice(0, 1500),
      precioEntrada: String(precioValido(c.precioEntrada) ?? ''),
      precioSalida: String(precioValido(c.precioSalida) ?? ''),
    }
    if (
      (c.precioEntrada.trim() && !limpio.precioEntrada) ||
      (c.precioSalida.trim() && !limpio.precioSalida)
    ) {
      return setMensaje({
        tono: 'aviso',
        texto: 'Los precios son números en dólares, por ejemplo 3.5.',
      })
    }
    if (c.pixel.trim() && !limpio.pixel) {
      return setMensaje({ tono: 'aviso', texto: 'El ID del píxel son solo números (15 o 16).' })
    }
    if (c.payphone.trim() && !limpio.payphone) {
      return setMensaje({ tono: 'aviso', texto: 'El enlace de Payphone debe empezar con https://' })
    }
    if (c.contacto.trim() && !limpio.contacto) {
      return setMensaje({ tono: 'aviso', texto: 'El contacto no es válido (máximo 120 letras).' })
    }
    setGuardando(true)
    setMensaje(null)
    const ahora = new Date().toISOString()
    const { error } = await cliente.from('ajustes_sitio').upsert(
      [
        [CLAVES_AJUSTE.pixelMeta, limpio.pixel],
        [CLAVES_AJUSTE.contacto, limpio.contacto],
        [CLAVES_AJUSTE.pagoPayphone, limpio.payphone],
        [CLAVES_AJUSTE.pagoTransferencia, limpio.transferencia],
        [CLAVES_AJUSTE.precioIaEntrada, limpio.precioEntrada],
        [CLAVES_AJUSTE.precioIaSalida, limpio.precioSalida],
      ].map(([clave, valor]) => ({ clave, valor, actualizado_en: ahora })),
      { onConflict: 'clave' },
    )
    setGuardando(false)
    setC(limpio)
    setMensaje(
      error
        ? {
            tono: 'aviso',
            texto:
              'No se pudo guardar. Solo el super administrador puede, y las migraciones 0006 y 0007 deben estar aplicadas.',
          }
        : { tono: 'ok', texto: 'Guardado. Se nota en el sitio en menos de un minuto.' },
    )
  }

  const campo = (k: keyof Campos) => ({
    value: c[k],
    disabled: !esSuper,
    onChange: (e: { target: { value: string } }) => setC({ ...c, [k]: e.target.value }),
  })

  return (
    <div className="space-y-6">
      {mensaje && <Aviso tono={mensaje.tono}>{mensaje.texto}</Aviso>}
      {!esSuper && (
        <Aviso>Puedes ver la configuración; solo el super administrador la cambia.</Aviso>
      )}

      <Tarjeta className="space-y-3">
        <h2 className="font-display text-xl font-semibold">Medición de anuncios</h2>
        <label className="block text-sm font-medium" htmlFor="cfg-pixel">
          ID del píxel de Meta
        </label>
        <input
          id="cfg-pixel"
          inputMode="numeric"
          className={claseCampo}
          placeholder="943860315036010"
          {...campo('pixel')}
        />
        <p className="text-xs text-tenue">
          Administrador de eventos → tu píxel → número de 15 a 16 dígitos. Un solo píxel sirve para
          toda la plataforma. Solo se activa cuando la persona acepta la medición.
        </p>
      </Tarjeta>

      <Tarjeta className="space-y-3">
        <h2 className="font-display text-xl font-semibold">Soporte</h2>
        <label className="block text-sm font-medium" htmlFor="cfg-contacto">
          Correo o WhatsApp de soporte
        </label>
        <input
          id="cfg-contacto"
          className={claseCampo}
          placeholder="soporte@tudominio.com"
          {...campo('contacto')}
        />
        <p className="text-xs text-tenue">
          Aparece en la cuenta, el aviso de privacidad y la página de pago.
        </p>
      </Tarjeta>

      <Tarjeta className="space-y-3">
        <h2 className="font-display text-xl font-semibold">Cobro</h2>
        <label className="block text-sm font-medium" htmlFor="cfg-payphone">
          Enlace de pago de Payphone
        </label>
        <input
          id="cfg-payphone"
          className={claseCampo}
          placeholder="https://ppls.me/…"
          {...campo('payphone')}
        />
        <label className="block text-sm font-medium" htmlFor="cfg-transf">
          Datos para transferencia
        </label>
        <textarea
          id="cfg-transf"
          rows={5}
          className={`${claseCampo} py-2`}
          placeholder={'Banco, tipo y número de cuenta, titular, cédula o RUC'}
          {...campo('transferencia')}
        />
        <p className="text-xs text-tenue">
          Se muestran en <span className="font-semibold">/pagar</span>. Deja vacío lo que no uses.
          Cuando alguien paga, le das el acceso desde Equipo → Personas.
        </p>
      </Tarjeta>

      <Tarjeta className="space-y-3">
        <h2 className="font-display text-xl font-semibold">Costo del asistente</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium" htmlFor="cfg-pe">
              Dólares por millón de tokens de entrada
            </label>
            <input
              id="cfg-pe"
              inputMode="decimal"
              className={claseCampo}
              {...campo('precioEntrada')}
            />
          </div>
          <div>
            <label className="block text-sm font-medium" htmlFor="cfg-ps">
              Dólares por millón de tokens de salida
            </label>
            <input
              id="cfg-ps"
              inputMode="decimal"
              className={claseCampo}
              {...campo('precioSalida')}
            />
          </div>
        </div>
        <p className="text-xs text-tenue">
          Cópialos de la página de precios de tu proveedor de IA. Sirven para estimar el costo por
          persona en Equipo → Costos.
        </p>
      </Tarjeta>

      {esSuper && (
        <Boton onClick={guardar} disabled={guardando}>
          {guardando ? 'Guardando…' : 'Guardar configuración'}
        </Boton>
      )}
    </div>
  )
}
