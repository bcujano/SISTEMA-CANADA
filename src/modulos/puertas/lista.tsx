import { Tarjeta } from '@/components/ui/primitivos'
import type { Puerta } from '@/lib/vias'
import { type Nivel, NOMBRE_GRUPO } from '@/lib/vias/tipos'

const TITULO: Record<Nivel, string> = {
  aplica: 'Puertas que aplican a tu caso',
  posible: 'Puertas posibles (con un paso más)',
  falta_dato: 'Te falta responder algo para saber',
  no_hoy: 'No hoy, y qué tendría que cambiar',
}
const ESTADO: Record<string, string> = {
  abierta: 'Abierta',
  limitada: 'Con topes o sorteos',
  pausada: 'Pausada',
  cerrada: 'Cerrada',
  temporal: 'Temporal',
}
const VERIF: Record<string, string> = {
  oficial: 'fuente oficial',
  prensa: 'según prensa especializada; confirmar en la fuente oficial',
  sin_verificar: 'sin verificar; confirmar con un profesional',
}

export function ListaPuertas({ lista, nivel }: { lista: Puerta[]; nivel: Nivel }) {
  const aqui = lista.filter((p) => p.lectura.nivel === nivel)
  if (aqui.length === 0) return null
  return (
    <section className="space-y-3">
      <h2 className="font-display text-2xl font-semibold">
        {TITULO[nivel]} <span className="text-tenue">({aqui.length})</span>
      </h2>
      {aqui.map(({ via, lectura }) => (
        <Tarjeta key={via.id} className="space-y-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-display text-lg font-semibold">{via.nombre}</p>
              <p className="text-xs text-tenue">
                {NOMBRE_GRUPO[via.grupo]} · {ESTADO[via.estado]}
              </p>
            </div>
          </div>
          <p className="text-sm font-medium">{lectura.porque}</p>
          {lectura.cambiaria && lectura.cambiaria !== '—' && (
            <p className="text-sm">
              <span className="font-semibold">Qué lo abriría: </span>
              {lectura.cambiaria}
            </p>
          )}
          <details className="text-sm">
            <summary className="cursor-pointer text-tenue">
              Qué es, requisitos y quién lo valida
            </summary>
            <div className="mt-2 space-y-2">
              <p>{via.resumen}</p>
              {via.requisitos.length > 0 && (
                <ul className="list-disc space-y-1 pl-5">
                  {via.requisitos.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              )}
              <p>
                <span className="font-semibold">Suele fallar cuando: </span>
                {via.falla}
              </p>
              <p>
                <span className="font-semibold">Valida: </span>
                {via.valida}
              </p>
              <p className="text-xs text-tenue">
                Revisado el {via.fuente.fecha} ·{' '}
                <a
                  href={via.fuente.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  {VERIF[via.fuente.verificacion]}
                </a>
              </p>
            </div>
          </details>
        </Tarjeta>
      ))}
    </section>
  )
}
