'use client'

import { cloneElement, type ReactElement, type ReactNode, useId } from 'react'
import { Ayuda } from '@/components/ui/ayuda'
import { claseCampo } from '@/components/ui/primitivos'
import type { ClaveTermino } from '@/lib/glosario'
import type { Notas, PruebaIdioma } from '@/lib/perfil-formulario'
import { PRUEBAS } from '@/lib/reglas/datos/idiomas-2026-10'
import type { NivelEducacion } from '@/lib/reglas/tipos'

export const EDUCACIONES: { valor: NivelEducacion; texto: string }[] = [
  { valor: 'ninguna', texto: 'Sin secundaria terminada' },
  { valor: 'secundaria', texto: 'Secundaria (bachillerato)' },
  { valor: 'postsecundaria_1', texto: 'Técnico o tecnológico de 1 año' },
  { valor: 'postsecundaria_2', texto: 'Técnico o tecnológico de 2 años' },
  { valor: 'licenciatura', texto: 'Título universitario de 3 años o más' },
  { valor: 'dos_o_mas', texto: 'Dos o más títulos (uno de 3 años o más)' },
  { valor: 'maestria', texto: 'Maestría o título profesional (medicina, derecho…)' },
  { valor: 'doctorado', texto: 'Doctorado (PhD)' },
]

/** Etiqueta que envuelve a su control: la asociación implícita es HTML válido y accesible. */
export function Campo({ etiqueta, children }: { etiqueta: ReactNode; children: ReactNode }) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: el control llega como hijo dentro de la etiqueta
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{etiqueta}</span>
      {children}
    </label>
  )
}

/**
 * Campo con ayuda: el botón de ayuda no puede ir dentro de la etiqueta (sería el control que la
 * etiqueta nombra), así que la etiqueta nombra al control por aria-labelledby.
 */
export function CampoConAyuda({
  etiqueta,
  ayuda,
  children,
}: {
  etiqueta: ReactNode
  ayuda: ClaveTermino
  children: ReactElement<{ 'aria-labelledby'?: string }>
}) {
  const id = useId()
  return (
    <div className="space-y-1.5">
      <div className="flex items-center text-sm font-medium">
        <span id={id}>{etiqueta}</span>
        <Ayuda termino={ayuda} />
      </div>
      {cloneElement(children, { 'aria-labelledby': id })}
    </div>
  )
}

export function Casilla({
  checked,
  onChange,
  children,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  children: ReactNode
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-borde bg-superficie px-3 text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 accent-[var(--acento)]"
      />
      {children}
    </label>
  )
}

export function SelectorEducacion({
  valor,
  onChange,
}: {
  valor: NivelEducacion
  onChange: (v: NivelEducacion) => void
}) {
  return (
    <select
      className={claseCampo}
      value={valor}
      onChange={(e) => onChange(e.target.value as NivelEducacion)}
    >
      {EDUCACIONES.map((e) => (
        <option key={e.valor} value={e.valor}>
          {e.texto}
        </option>
      ))}
    </select>
  )
}

const ETIQUETAS: Record<keyof Notas, string> = {
  habla: 'Habla',
  escucha: 'Escucha',
  lectura: 'Lectura',
  escritura: 'Escritura',
}

/** Grupo de campos con título (para no anidar etiquetas cuando hay varios controles). */
export function Grupo({ titulo, children }: { titulo: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="space-y-1.5">
      <legend className="mb-1.5 text-sm font-medium">{titulo}</legend>
      {children}
    </fieldset>
  )
}

/** Prueba de idioma con sus cuatro notas, tal como aparecen en el certificado. */
export function CampoPrueba({
  valor,
  onChange,
  permitirNinguna = true,
}: {
  valor: PruebaIdioma
  onChange: (v: PruebaIdioma) => void
  permitirNinguna?: boolean
}) {
  return (
    <div className="space-y-3">
      <select
        aria-label="Prueba de idioma"
        className={claseCampo}
        value={valor.prueba}
        onChange={(e) => onChange({ ...valor, prueba: e.target.value as PruebaIdioma['prueba'] })}
      >
        {permitirNinguna && <option value="ninguna">Todavía no tengo prueba</option>}
        {Object.entries(PRUEBAS).map(([clave, p]) => (
          <option key={clave} value={clave}>
            {p.nombre} ({p.idioma === 'ingles' ? 'inglés' : 'francés'})
          </option>
        ))}
      </select>
      {valor.prueba !== 'ninguna' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(Object.keys(ETIQUETAS) as (keyof Notas)[]).map((h) => (
            <Campo key={h} etiqueta={<span className="text-xs text-tenue">{ETIQUETAS[h]}</span>}>
              <input
                inputMode="decimal"
                className={`${claseCampo} cifra`}
                value={valor.notas[h]}
                placeholder="Nota"
                onChange={(e) =>
                  onChange({ ...valor, notas: { ...valor.notas, [h]: e.target.value } })
                }
              />
            </Campo>
          ))}
        </div>
      )}
    </div>
  )
}
