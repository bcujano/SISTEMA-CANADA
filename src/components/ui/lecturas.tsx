import type { Lectura } from '@/lib/lecturas'

const PUNTO = { alerta: 'bg-aviso', oportunidad: 'bg-ok', dato: 'bg-tenue' }

/**
 * Lecturas de un resultado: qué decisión sale del dato. Cerradas por defecto; si hay alertas u
 * oportunidades, el contador se ve sin abrir el bloque.
 */
export function Lecturas({ lecturas }: { lecturas: Lectura[] }) {
  if (lecturas.length === 0) return null
  const importantes = lecturas.filter((l) => l.tono !== 'dato').length
  return (
    <details className="group rounded-2xl border border-borde bg-superficie-2/60 p-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold">
        <span>
          Qué significa esto para ti
          {importantes > 0 && (
            <span className="ml-2 rounded-full bg-acento-suave px-2 py-0.5 text-xs text-acento">
              {importantes} para decidir
            </span>
          )}
        </span>
        <span className="text-tenue group-open:hidden">Ver {lecturas.length}</span>
        <span className="hidden text-tenue group-open:inline">Ocultar</span>
      </summary>
      <ul className="mt-4 space-y-4">
        {lecturas.map((l) => (
          <li key={l.titulo} className="flex gap-3">
            <span className={`mt-1.5 size-2 shrink-0 rounded-full ${PUNTO[l.tono]}`} aria-hidden />
            <div className="text-sm">
              <p className="font-semibold">{l.titulo}</p>
              <p className="mt-0.5 text-tenue">{l.texto}</p>
              <p className="mt-1 text-xs text-tenue">Fuente: {l.fuente}</p>
            </div>
          </li>
        ))}
      </ul>
    </details>
  )
}
