'use client'

import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Boton, Tarjeta } from '@/components/ui/primitivos'
import { useSesion } from '@/lib/nube/sesion'
import { CLAVES_AJUSTE } from '@/server/claves-ajuste'
import { TEMAS } from '@/temas/registro'

/** Qué diseño de página de inicio se muestra. Es independiente del tema del sistema. */
export function SelectorLanding({ esSuper }: { esSuper: boolean }) {
  const { cliente } = useSesion()
  const [activo, setActivo] = useState<string | null>(null)
  const [trabajando, setTrabajando] = useState<string | null>(null)
  const [mensaje, setMensaje] = useState<string | null>(null)

  useEffect(() => {
    if (!cliente) return
    cliente
      .from('ajustes_sitio')
      .select('valor')
      .eq('clave', CLAVES_AJUSTE.landing)
      .maybeSingle()
      .then(({ data }) =>
        setActivo(typeof data?.valor === 'string' ? data.valor : (TEMAS[0]?.id ?? null)),
      )
  }, [cliente])

  async function activar(id: string) {
    if (!cliente) return
    setMensaje(null)
    setTrabajando(id)
    const { error } = await cliente
      .from('ajustes_sitio')
      .upsert(
        { clave: CLAVES_AJUSTE.landing, valor: id, actualizado_en: new Date().toISOString() },
        { onConflict: 'clave' },
      )
    setTrabajando(null)
    if (error) return setMensaje('No se pudo cambiar. Solo el super administrador puede hacerlo.')
    setActivo(id)
    setMensaje('Listo. La página de inicio cambia en menos de un minuto.')
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-semibold">Página de inicio</h2>
        <p className="text-sm text-tenue">
          Estructura de la página que ve la gente al entrar. Con «Arce sobrio» la página toma los
          colores y letras del tema del sistema; «Postal de Canadá» trae su propio estilo.
        </p>
      </div>
      {mensaje && <p className="text-sm font-semibold text-ok">{mensaje}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {TEMAS.map((t) => (
          <Tarjeta key={t.id} className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-lg font-semibold">{t.nombre}</h3>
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
                disabled={!esSuper || activo === t.id || trabajando !== null}
              >
                {trabajando === t.id ? 'Activando…' : 'Activar'}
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
    </section>
  )
}
