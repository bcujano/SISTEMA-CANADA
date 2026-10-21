'use client'

import { Boton, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { temaConAjuste } from '@/temas/sistema/css'
import { NOMBRES_FUENTE } from '@/temas/sistema/fuentes'
import {
  type AjusteTema,
  NOMBRES_TOKEN,
  type TemaSistema,
  type Tokens,
} from '@/temas/sistema/tipos'

type ClaveColor = keyof typeof NOMBRES_TOKEN

/** Ajustes finos del tema activo: colores de cada modo, radios y tipografía. Se ven en vivo y se guardan aparte. */
export function EditorTema({
  base,
  ajuste,
  guardando,
  alCambiar,
  alGuardar,
  alRestaurar,
}: {
  base: TemaSistema
  ajuste: AjusteTema
  guardando: boolean
  alCambiar: (a: AjusteTema) => void
  alGuardar: () => void
  alRestaurar: () => void
}) {
  const t = temaConAjuste(base, ajuste)
  const modos: ('claro' | 'oscuro')[] = base.modo === 'ambos' ? ['claro', 'oscuro'] : [base.modo]

  const color = (modo: 'claro' | 'oscuro', k: ClaveColor, v: string) =>
    alCambiar({ ...ajuste, [modo]: { ...ajuste[modo], [k]: v } })

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-semibold">Ajustar «{base.nombre}»</h2>
        <p className="text-sm text-tenue">
          Cambia lo que quieras sobre el tema activo; se ve al instante en tu navegador. «Guardar»
          lo aplica a todos.
        </p>
      </div>

      {modos.map((modo) => (
        <Tarjeta key={modo} className="space-y-3">
          <p className="etiqueta">Colores{modos.length > 1 ? ` · modo ${modo}` : ''}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.keys(NOMBRES_TOKEN) as ClaveColor[]).map((k) => (
              <label key={k} className="flex items-center gap-3 text-sm">
                <input
                  type="color"
                  aria-label={NOMBRES_TOKEN[k]}
                  value={t[modo][k as keyof Tokens]}
                  onChange={(e) => color(modo, k, e.target.value)}
                  className="size-9 shrink-0 cursor-pointer rounded-lg border border-borde bg-transparent p-0.5"
                />
                <span className="min-w-0 flex-1">
                  {NOMBRES_TOKEN[k]}
                  <span className="cifra block text-xs text-tenue">
                    {t[modo][k as keyof Tokens]}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </Tarjeta>
      ))}

      <Tarjeta className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-sm">
          <span className="font-semibold">Redondeo de tarjetas: {t.radios.tarjeta}px</span>
          <input
            type="range"
            min={0}
            max={48}
            value={t.radios.tarjeta}
            onChange={(e) =>
              alCambiar({
                ...ajuste,
                radios: { ...ajuste.radios, tarjeta: Number(e.target.value) },
              })
            }
            className="w-full"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-semibold">
            Redondeo de botones: {t.radios.boton >= 100 ? 'pastilla' : `${t.radios.boton}px`}
          </span>
          <input
            type="range"
            min={0}
            max={40}
            value={Math.min(t.radios.boton, 40)}
            onChange={(e) =>
              alCambiar({
                ...ajuste,
                radios: {
                  ...ajuste.radios,
                  boton: Number(e.target.value) === 40 ? 9999 : Number(e.target.value),
                },
              })
            }
            className="w-full"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-semibold">Letra de los títulos</span>
          <select
            className={claseCampo}
            value={t.fuentes.titulos}
            onChange={(e) =>
              alCambiar({ ...ajuste, fuentes: { ...ajuste.fuentes, titulos: e.target.value } })
            }
          >
            {NOMBRES_FUENTE.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-semibold">Letra del texto</span>
          <select
            className={claseCampo}
            value={t.fuentes.texto}
            onChange={(e) =>
              alCambiar({ ...ajuste, fuentes: { ...ajuste.fuentes, texto: e.target.value } })
            }
          >
            {NOMBRES_FUENTE.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-semibold">Peso de los títulos: {t.fuentes.peso}</span>
          <input
            type="range"
            min={300}
            max={900}
            step={100}
            value={t.fuentes.peso}
            onChange={(e) =>
              alCambiar({ ...ajuste, fuentes: { ...ajuste.fuentes, peso: Number(e.target.value) } })
            }
            className="w-full"
          />
        </label>
      </Tarjeta>

      <p className="text-xs text-tenue">
        Las letras nuevas se cargan al guardar; en la prueba en vivo pueden verse con la letra del
        sistema hasta recargar.
      </p>
      <div className="flex flex-wrap gap-3">
        <Boton onClick={alGuardar} disabled={guardando}>
          {guardando ? 'Guardando…' : 'Guardar ajustes'}
        </Boton>
        <Boton variante="secundario" onClick={alRestaurar} disabled={guardando}>
          Restaurar el diseño original
        </Boton>
      </div>
    </section>
  )
}
