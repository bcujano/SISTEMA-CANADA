'use client'

import { useEffect, useMemo, useState } from 'react'
import { Aviso, Boton, Tarjeta } from '@/components/ui/primitivos'
import { useSesion } from '@/lib/nube/sesion'
import { CLAVES_AJUSTE } from '@/server/claves-ajuste'
import { cssDelTema, leerAjuste, temaConAjuste } from '@/temas/sistema/css'
import { TEMAS_SISTEMA, temaSistemaPorId } from '@/temas/sistema/temas'
import type { AjusteTema, TemaSistema } from '@/temas/sistema/tipos'
import { EditorTema } from './editor-tema'

const ID_PRUEBA = 'sc-tema-prueba'

/** Aplica un tema solo en este navegador, para verlo antes de activarlo. */
function probar(tema: TemaSistema | null) {
  document.getElementById(ID_PRUEBA)?.remove()
  const html = document.documentElement
  if (!tema) return
  const estilo = document.createElement('style')
  estilo.id = ID_PRUEBA
  estilo.textContent = cssDelTema(tema).replaceAll(`[data-tema=${tema.id}]`, '[data-tema]')
  document.head.appendChild(estilo)
  html.setAttribute('data-modo', tema.modo)
}

const muestras = (t: TemaSistema) => [
  { n: 'fondo-claro', c: t.claro.fondo },
  { n: 'tarjeta-claro', c: t.claro.superficie },
  { n: 'accion-claro', c: t.claro.acento },
  { n: 'fondo-oscuro', c: t.oscuro.fondo },
  { n: 'accion-oscuro', c: t.oscuro.acento },
]

/** Panel de control de diseños: elegir el tema de todo el sistema, ajustarlo y elegir la página de inicio. */
export function PanelTemas() {
  const { cliente, usuario, rol, cargando } = useSesion()
  const [activoId, setActivoId] = useState<string>(TEMAS_SISTEMA[0]?.id ?? '')
  const [ajuste, setAjuste] = useState<AjusteTema>({})
  const [probando, setProbando] = useState<string | null>(null)
  const [mensaje, setMensaje] = useState<{ tono: 'ok' | 'aviso'; texto: string } | null>(null)
  const [guardando, setGuardando] = useState(false)
  const esSuper = rol === 'super_admin'

  useEffect(() => {
    if (!cliente) return
    cliente
      .from('ajustes_sitio')
      .select('clave, valor')
      .in('clave', [CLAVES_AJUSTE.sistema, CLAVES_AJUSTE.ajusteSistema])
      .then(({ data }) => {
        for (const f of data ?? []) {
          if (f.clave === CLAVES_AJUSTE.sistema) setActivoId(temaSistemaPorId(String(f.valor)).id)
          if (f.clave === CLAVES_AJUSTE.ajusteSistema) setAjuste(leerAjuste(String(f.valor)))
        }
      })
  }, [cliente])

  useEffect(() => () => probar(null), [])

  const activo = useMemo(() => temaSistemaPorId(activoId), [activoId])

  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario || (rol !== 'super_admin' && rol !== 'admin')) {
    return <Aviso>Esta sección es solo para el equipo.</Aviso>
  }

  async function guardar(clave: string, valor: string, ok: string) {
    if (!cliente) return false
    setGuardando(true)
    setMensaje(null)
    const { error } = await cliente
      .from('ajustes_sitio')
      .upsert({ clave, valor, actualizado_en: new Date().toISOString() }, { onConflict: 'clave' })
    setGuardando(false)
    if (error) {
      setMensaje({
        tono: 'aviso',
        texto:
          'No se pudo guardar. Solo el super administrador puede, y las migraciones 0006 y 0007 deben estar aplicadas.',
      })
      return false
    }
    setMensaje({ tono: 'ok', texto: ok })
    return true
  }

  async function activar(id: string) {
    probar(null)
    setProbando(null)
    if (
      await guardar(
        CLAVES_AJUSTE.sistema,
        id,
        'Listo. El sistema cambia en menos de un minuto para todos.',
      )
    ) {
      setActivoId(id)
      setAjuste({})
      await guardar(
        CLAVES_AJUSTE.ajusteSistema,
        '{}',
        'Tema activado. Cambia en menos de un minuto para todos.',
      )
    }
  }

  return (
    <div className="space-y-10">
      {mensaje && <Aviso tono={mensaje.tono}>{mensaje.texto}</Aviso>}
      {!esSuper && (
        <Aviso>
          Puedes ver y probar los diseños; solo el super administrador puede activarlos.
        </Aviso>
      )}

      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold">
            Diseño del sistema y de la página de inicio
          </h2>
          <p className="text-sm text-tenue">
            Cada diseño cambia la aplicación entera y trae su propia página de inicio. «Ver inicio»
            abre la página de inicio con ese diseño sin activarlo; «Probar» aplica los colores solo
            en tu navegador; «Activar» lo aplica para todos.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEMAS_SISTEMA.map((t) => (
            <Tarjeta key={t.id} className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-semibold">{t.nombre}</h3>
                  <p className="text-xs text-tenue">{t.referencia}</p>
                </div>
                {activoId === t.id && (
                  <span className="rounded-full bg-ok-suave px-2.5 py-1 text-xs font-semibold text-ok">
                    Activo
                  </span>
                )}
              </div>
              <div className="flex gap-1.5" aria-hidden>
                {muestras(t).map((m) => (
                  <span
                    key={m.n}
                    className="size-6 rounded-full border border-borde"
                    style={{ background: m.c }}
                  />
                ))}
              </div>
              <p className="text-xs text-tenue">
                {t.modo === 'ambos'
                  ? 'Claro y oscuro'
                  : t.modo === 'oscuro'
                    ? 'Solo oscuro'
                    : 'Solo claro'}{' '}
                · {t.fuentes.titulos}
              </p>
              <div className="flex flex-wrap gap-2">
                <Boton
                  variante="secundario"
                  onClick={() => {
                    const x = probando === t.id ? null : t.id
                    setProbando(x)
                    probar(x ? t : null)
                  }}
                >
                  {probando === t.id ? 'Quitar prueba' : 'Probar'}
                </Boton>
                <a
                  href={`/vista-previa/${t.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center rounded-[var(--r-boton,12px)] border border-borde px-5 text-sm font-semibold hover:bg-superficie-2"
                >
                  Ver inicio
                </a>
                <Boton
                  onClick={() => activar(t.id)}
                  disabled={!esSuper || guardando || activoId === t.id}
                >
                  Activar
                </Boton>
              </div>
            </Tarjeta>
          ))}
        </div>
      </section>

      {esSuper && (
        <EditorTema
          base={temaSistemaPorId(activoId)}
          ajuste={ajuste}
          guardando={guardando}
          alCambiar={(a) => {
            setAjuste(a)
            probar(temaConAjuste(activo, a))
          }}
          alGuardar={async () => {
            if (
              await guardar(
                CLAVES_AJUSTE.ajusteSistema,
                JSON.stringify(ajuste),
                'Ajustes guardados. Cambian en menos de un minuto para todos.',
              )
            ) {
              probar(null)
            }
          }}
          alRestaurar={async () => {
            probar(null)
            setAjuste({})
            await guardar(
              CLAVES_AJUSTE.ajusteSistema,
              '{}',
              'Tema restaurado a su diseño original.',
            )
          }}
        />
      )}
    </div>
  )
}
