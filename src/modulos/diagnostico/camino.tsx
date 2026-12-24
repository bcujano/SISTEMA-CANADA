import { Check, CircleQuestionMark, X } from 'lucide-react'
import { cx, Tarjeta } from '@/components/ui/primitivos'
import { fechaLarga } from '@/lib/formato'
import type { EvaluacionPrograma, Requisito } from '@/lib/reglas/programas'

const ESTADO = {
  cumples: { texto: 'Cumples los mínimos', clase: 'bg-ok-suave text-ok' },
  falta_dato: { texto: 'Falta un dato', clase: 'bg-acento-suave text-acento' },
  te_falta: { texto: '', clase: 'bg-aviso-suave text-aviso' },
  cerrado: { texto: 'Cerrada para tu perfil', clase: 'bg-superficie-2 text-tenue' },
} as const

function etiquetaEstado(c: EvaluacionPrograma) {
  if (c.estado !== 'te_falta') return ESTADO[c.estado].texto
  const grandes = c.requisitos.filter((r) => r.estado === 'falta' && r.grande).length
  const base = c.pasos.length === 1 ? 'Te falta 1 paso' : `Te faltan ${c.pasos.length} pasos`
  if (grandes === 0) return base
  if (c.pasos.length === 1) return 'Te falta 1 paso grande'
  return `${base} (${grandes} ${grandes === 1 ? 'grande' : 'grandes'})`
}

function Icono({ estado }: { estado: Requisito['estado'] }) {
  const comun = 'mt-0.5 size-4 shrink-0'
  if (estado === 'cumple') return <Check aria-label="Cumple" className={cx(comun, 'text-ok')} />
  if (estado === 'pregunta') {
    return <CircleQuestionMark aria-label="Falta el dato" className={cx(comun, 'text-acento')} />
  }
  return <X aria-label="Falta" className={cx(comun, 'text-aviso')} />
}

/** Una vía del mapa: estado, requisito por requisito, qué hacer y de dónde sale cada regla. */
export function Camino({ camino, abierto }: { camino: EvaluacionPrograma; abierto: boolean }) {
  const cerrado = camino.estado === 'cerrado'
  return (
    <Tarjeta className={cx(cerrado && 'opacity-80')}>
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={cx(
            'rounded-full px-2.5 py-1 text-xs font-semibold',
            ESTADO[camino.estado].clase,
          )}
        >
          {etiquetaEstado(camino)}
        </span>
        <span className="text-xs text-tenue">
          {camino.tipo === 'residencia' ? 'Residencia permanente' : 'Puente temporal'}
        </span>
      </div>
      <h3 className="mt-3 font-display text-xl font-semibold">{camino.nombre}</h3>
      <p className="text-xs text-tenue">{camino.oficial}</p>
      <p className="mt-2 text-sm text-pretty">{camino.resumen}</p>

      <details className="mt-4 border-t border-borde pt-4" open={abierto}>
        <summary className="cursor-pointer text-sm font-semibold">Requisitos y qué hacer</summary>
        <ul className="mt-3 space-y-3">
          {camino.requisitos.map((r) => (
            <li key={r.texto} className="flex gap-2.5 text-sm">
              <Icono estado={r.estado} />
              <div>
                <p className={cx(r.estado === 'cumple' && 'text-tenue')}>{r.texto}</p>
                {r.paso && !cerrado && (
                  <p
                    className={cx('mt-0.5', r.estado === 'pregunta' ? 'text-acento' : 'text-tenue')}
                  >
                    {r.estado === 'pregunta' ? r.paso : `Qué hacer: ${r.paso}`}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        {camino.notas.length > 0 && (
          <ul className="mt-4 space-y-1.5 rounded-xl bg-superficie-2 px-4 py-3 text-xs text-tenue">
            {camino.notas.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        )}
        <div className="mt-4 text-xs text-tenue">
          <p>
            Fuentes oficiales (canada.ca), verificadas el{' '}
            {fechaLarga(camino.fuentes[0]?.verificado_en ?? '')}:
          </p>
          <ul className="mt-1 space-y-1">
            {camino.fuentes.map((f) => (
              <li key={f.url}>
                <a
                  href={f.url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-2"
                >
                  {f.titulo}
                </a>
                {f.fecha_pagina && ` · página del ${fechaLarga(f.fecha_pagina)}`}
              </li>
            ))}
          </ul>
        </div>
      </details>
    </Tarjeta>
  )
}
