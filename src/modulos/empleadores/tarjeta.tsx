import { Boton, cx, Tarjeta } from '@/components/ui/primitivos'
import { corrienteEs, provinciaEs } from '@/lib/geografia'
import type { Empleador } from '@/lib/ingesta/tipos'
import { etiquetaTeer } from '@/lib/ocupaciones'

const MAX_OCUPACIONES = 4

/** URL de búsqueda web del empleador: los datos oficiales no traen sitio ni contacto. */
const buscarEnLaWeb = (e: Empleador) =>
  `https://www.google.com/search?q=${encodeURIComponent(`${e.nombre} ${e.ciudad} ${provinciaEs(e.provincia)} careers`)}`

export function TarjetaEmpleador({
  empleador: e,
  nocs,
  elegidas,
  puestosRelevantes,
  enLista,
  onAgregar,
}: {
  empleador: Empleador
  nocs: Record<string, string>
  /** Ocupaciones de la persona: se muestran primero. */
  elegidas: string[]
  puestosRelevantes: number
  enLista: boolean
  onAgregar: () => void
}) {
  const ocupaciones = [...e.ocupaciones].sort(
    (a, b) =>
      Number(elegidas.includes(b.noc)) - Number(elegidas.includes(a.noc)) || b.puestos - a.puestos,
  )
  return (
    <Tarjeta className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-tight font-semibold text-balance">
            {e.nombre}
          </h3>
          <p className="mt-1 text-sm text-tenue">
            {[e.ciudad, provinciaEs(e.provincia), e.postal].filter(Boolean).join(' · ')}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="cifra font-display text-2xl font-semibold">{puestosRelevantes}</p>
          <p className="text-xs text-tenue">puestos</p>
        </div>
      </div>

      <ul className="space-y-1.5 text-sm">
        {ocupaciones.slice(0, MAX_OCUPACIONES).map((o) => (
          <li key={o.noc} className="flex items-baseline justify-between gap-3">
            <span className={cx(elegidas.includes(o.noc) && 'font-semibold')}>
              {nocs[o.noc] ?? o.noc}
            </span>
            <span className="cifra shrink-0 text-xs text-tenue">
              {o.noc} · {etiquetaTeer(o.noc)} · {o.puestos}
            </span>
          </li>
        ))}
        {ocupaciones.length > MAX_OCUPACIONES && (
          <li className="text-xs text-tenue">
            y {ocupaciones.length - MAX_OCUPACIONES} ocupación(es) más
          </li>
        )}
      </ul>

      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {e.corrientes.map((c) => (
          <span key={c} className="rounded-full bg-superficie-2 px-2.5 py-1 text-tenue">
            {corrienteEs(c)}
          </span>
        ))}
        <span className="text-tenue">
          Con LMIA en {e.trimestres.length} de los últimos trimestres · {e.lmias} aprobación(es)
        </span>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        <Boton
          variante={enLista ? 'secundario' : 'primario'}
          onClick={onAgregar}
          disabled={enLista}
        >
          {enLista ? 'En mi lista' : 'Agregar a mi lista'}
        </Boton>
        <a
          href={buscarEnLaWeb(e)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center rounded-xl px-4 text-sm font-semibold text-acento underline underline-offset-2"
        >
          Buscar su contacto en la web
        </a>
      </div>
    </Tarjeta>
  )
}
