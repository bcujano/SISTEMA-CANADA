'use client'

import { useId, useState } from 'react'
import { type ClaveTermino, GLOSARIO } from '@/lib/glosario'

/**
 * Icono de ayuda de un término: se abre al tocar o al pasar el cursor; se cierra al salir, al
 * tocar fuera o con Escape. Al tocar solo abre, porque en el celular el toque también dispara
 * el «pasar el cursor» y un interruptor lo cerraría al instante.
 */
export function Ayuda({ termino }: { termino: ClaveTermino }) {
  const t = GLOSARIO[termino]
  const [abierto, setAbierto] = useState(false)
  const id = useId()
  return (
    <span className="relative inline-flex align-middle">
      <button
        type="button"
        aria-label={`Qué es ${t.titulo}`}
        aria-expanded={abierto}
        aria-controls={id}
        onClick={() => setAbierto(true)}
        onMouseEnter={() => setAbierto(true)}
        onMouseLeave={() => setAbierto(false)}
        onBlur={() => setAbierto(false)}
        onKeyDown={(e) => e.key === 'Escape' && setAbierto(false)}
        className="ml-1 inline-flex size-5 items-center justify-center rounded-full border border-borde text-[11px] font-semibold text-tenue hover:text-tinta"
      >
        ?
      </button>
      {abierto && (
        <span
          id={id}
          role="tooltip"
          className="absolute top-7 left-1/2 z-20 w-72 -translate-x-1/2 rounded-xl border border-borde bg-superficie p-4 text-left text-xs leading-relaxed font-normal text-tinta normal-case tracking-normal shadow-tarjeta"
        >
          <span className="mb-1 block text-sm font-semibold">{t.titulo}</span>
          <span className="block">{t.que_es}</span>
          <span className="mt-2 block text-tenue">
            <b className="text-tinta">De dónde sale:</b> {t.de_donde}
          </span>
          <span className="mt-1 block text-tenue">
            <b className="text-tinta">Cómo te afecta:</b> {t.efecto}
          </span>
          <span className="mt-1 block text-tenue">
            <b className="text-tinta">Ejemplo:</b> {t.ejemplo}
          </span>
        </span>
      )}
    </span>
  )
}
