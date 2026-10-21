'use client'

import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Aviso, Boton, Tarjeta } from '@/components/ui/primitivos'
import { useSesion } from '@/lib/nube/sesion'
import { TEMAS } from '@/temas/registro'

const CLAVE = 'tema_landing'

/** Elige el diseño de la página de inicio. Solo el super administrador puede cambiarlo (lo decide la base de datos). */
export function ElegirTema() {
  const { cliente, usuario, rol, cargando } = useSesion()
  const [activo, setActivo] = useState<string | null>(null)
  const [trabajando, setTrabajando] = useState<string | null>(null)
  const [mensaje, setMensaje] = useState<string | null>(null)

  useEffect(() => {
    if (!cliente) return
    cliente
      .from('ajustes_sitio')
      .select('valor')
      .eq('clave', CLAVE)
      .maybeSingle()
      .then(({ data }) =>
        setActivo(typeof data?.valor === 'string' ? data.valor : (TEMAS[0]?.id ?? null)),
      )
  }, [cliente])

  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario || (rol !== 'super_admin' && rol !== 'admin')) {
    return <Aviso>Esta sección es solo para el equipo.</Aviso>
  }

  async function activar(id: string) {
    if (!cliente) return
    setMensaje(null)
    setTrabajando(id)
    const { error } = await cliente
      .from('ajustes_sitio')
      .upsert(
        { clave: CLAVE, valor: id, actualizado_en: new Date().toISOString() },
        { onConflict: 'clave' },
      )
    setTrabajando(null)
    if (error) {
      setMensaje(
        'No se pudo cambiar el diseño. Solo el super administrador puede hacerlo, y la migración 0006 debe estar aplicada.',
      )
      return
    }
    setActivo(id)
    setMensaje('Listo. La página de inicio cambia en menos de un minuto.')
  }

  return (
    <div className="space-y-4">
      {mensaje && <Aviso tono="ok">{mensaje}</Aviso>}
      <div className="grid gap-4 sm:grid-cols-2">
        {TEMAS.map((t) => (
          <Tarjeta key={t.id} className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold">{t.nombre}</h2>
              {activo === t.id && (
                <span className="inline-flex items-center gap-1 rounded-full bg-ok-suave px-3 py-1 text-xs font-semibold text-ok">
                  <Check className="size-3.5" aria-hidden /> Activo
                </span>
              )}
            </div>
            <p className="text-sm text-tenue">{t.descripcion}</p>
            <div className="flex flex-wrap gap-2">
              <Boton
                onClick={() => activar(t.id)}
                disabled={activo === t.id || trabajando !== null}
              >
                {trabajando === t.id ? 'Activando…' : 'Activar este diseño'}
              </Boton>
              <a
                href={`/vista-previa/${t.id}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-xl border border-borde px-5 text-sm font-semibold hover:bg-superficie-2"
              >
                Ver
              </a>
            </div>
          </Tarjeta>
        ))}
      </div>
      <p className="text-xs text-tenue">«Ver» abre el diseño en otra pestaña sin activarlo.</p>
    </div>
  )
}
