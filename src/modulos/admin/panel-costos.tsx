'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Aviso, Tarjeta } from '@/components/ui/primitivos'
import { precioValido } from '@/lib/ajustes-sitio'
import { type CostoPersona, costosPorPersona, type UsoFila } from '@/lib/costos'
import { miles } from '@/lib/formato'
import { useSesion } from '@/lib/nube/sesion'
import { CLAVES_AJUSTE } from '@/server/claves-ajuste'

const DIAS = 30
const usd = (n: number) =>
  `US$${n.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** Lo que gasta cada persona en el asistente (chat y estrategia), con los precios que escribió el equipo. */
export function PanelCostos() {
  const { cliente, usuario, rol, cargando } = useSesion()
  const [filas, setFilas] = useState<(CostoPersona & { correo: string })[] | null>(null)
  const [hayPrecios, setHayPrecios] = useState(true)
  const [error, setError] = useState(false)
  const esEquipo = rol === 'super_admin' || rol === 'admin'

  useEffect(() => {
    if (!cliente || !esEquipo) return
    const desde = new Date(Date.now() - DIAS * 86_400_000).toISOString()
    Promise.all([
      cliente
        .from('uso_asistente')
        .select('usuario_id, tipo, tokens_entrada, tokens_salida')
        .gte('creado_en', desde)
        .limit(10000),
      cliente.from('perfiles').select('id, correo').limit(1000),
      cliente
        .from('ajustes_sitio')
        .select('clave, valor')
        .in('clave', [CLAVES_AJUSTE.precioIaEntrada, CLAVES_AJUSTE.precioIaSalida]),
    ]).then(([uso, perfiles, ajustes]) => {
      if (uso.error) return setError(true)
      const v = (k: string) => String(ajustes.data?.find((f) => f.clave === k)?.valor ?? '')
      const entrada = precioValido(v(CLAVES_AJUSTE.precioIaEntrada))
      const salida = precioValido(v(CLAVES_AJUSTE.precioIaSalida))
      const precios = entrada !== null && salida !== null ? { entrada, salida } : null
      setHayPrecios(precios !== null)
      const correo = new Map((perfiles.data ?? []).map((p) => [p.id as string, String(p.correo)]))
      setFilas(
        costosPorPersona((uso.data ?? []) as UsoFila[], precios).map((c) => ({
          ...c,
          correo: correo.get(c.usuario_id) ?? 'Cuenta borrada',
        })),
      )
    })
  }, [cliente, esEquipo])

  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario || !esEquipo) return <Aviso>Esta sección es solo para el equipo.</Aviso>
  if (error)
    return <Aviso>No pudimos cargar el uso. Revisa que las migraciones estén aplicadas.</Aviso>
  if (!filas) return <p className="text-sm text-tenue">Cargando…</p>

  const total = filas.reduce((a, f) => a + (f.costo ?? 0), 0)
  return (
    <div className="space-y-6">
      {!hayPrecios && (
        <Aviso>
          Falta el precio por millón de tokens. Escríbelo en{' '}
          <Link href="/admin/configuracion" className="underline">
            Configuración
          </Link>{' '}
          (lo tomas de la página de precios de tu proveedor) para ver el costo en dólares.
        </Aviso>
      )}
      <Tarjeta>
        <p className="etiqueta">Últimos {DIAS} días</p>
        <p className="cifra mt-2 font-display text-4xl font-semibold">
          {hayPrecios
            ? usd(total)
            : `${miles(filas.reduce((a, f) => a + f.tokensEntrada + f.tokensSalida, 0))} tokens`}
        </p>
        <p className="mt-1 text-sm text-tenue">
          {filas.length} personas con uso. Estimado: tokens guardados × el precio que escribiste.
        </p>
      </Tarjeta>
      <Tarjeta className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-tenue">
            <tr>
              <th className="py-2 pr-4">Persona</th>
              <th className="py-2 pr-4">Chat</th>
              <th className="py-2 pr-4">Estrategias</th>
              <th className="py-2 pr-4">Tokens (entrada / salida)</th>
              <th className="py-2">Costo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borde">
            {filas.map((f) => (
              <tr key={f.usuario_id}>
                <td className="py-2 pr-4 break-all">{f.correo}</td>
                <td className="cifra py-2 pr-4">{f.chat}</td>
                <td className="cifra py-2 pr-4">{f.estrategias}</td>
                <td className="cifra py-2 pr-4">
                  {miles(f.tokensEntrada)} / {miles(f.tokensSalida)}
                </td>
                <td className="cifra py-2">{f.costo === null ? '—' : usd(f.costo)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filas.length === 0 && (
          <p className="py-4 text-sm text-tenue">Aún no hay uso registrado.</p>
        )}
      </Tarjeta>
    </div>
  )
}
