import Link from 'next/link'
import { Tarjeta } from '@/components/ui/primitivos'
import { dineroHora, miles } from '@/lib/formato'
import { provinciaEs } from '@/lib/geografia'
import type { DemandaOcupacion } from '@/lib/ingesta/tipos'
import { tendencia } from '@/lib/mercado'
import { etiquetaTeer } from '@/lib/ocupaciones'
import { Barras, Serie } from './barras'

/** Demanda de una ocupación: cuántos avisos hay, dónde, cuánto pagan y hacia dónde va. */
export function TarjetaOcupacion({
  noc,
  o,
  meses,
}: {
  noc: string
  o: DemandaOcupacion
  meses: string[]
}) {
  const cambio = tendencia(o.serie)
  const provincias = Object.entries(o.por_provincia)
    .filter(([p]) => p !== 'Sin dato')
    .sort((a, b) => b[1].avisos - a[1].avisos)
    .slice(0, 6)
  const completo = o.avisos > 0 ? Math.round((o.tiempo_completo / o.avisos) * 100) : 0

  return (
    <Tarjeta className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold">{o.nombre}</h3>
          <p className="cifra text-xs text-tenue">
            NOC {noc} · {etiquetaTeer(noc)}
          </p>
        </div>
        <Link href="/empleadores" className="shrink-0 text-sm font-semibold text-acento underline">
          Ver empleadores
        </Link>
      </div>

      <dl className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-superficie-2 px-2 py-3">
          <dd className="cifra font-display text-2xl font-semibold">{miles(o.avisos)}</dd>
          <dt className="text-xs text-tenue">avisos este mes</dt>
        </div>
        <div className="rounded-xl bg-superficie-2 px-2 py-3">
          <dd className="cifra font-display text-2xl font-semibold">{miles(o.vacantes)}</dd>
          <dt className="text-xs text-tenue">vacantes</dt>
        </div>
        <div className="rounded-xl bg-superficie-2 px-2 py-3">
          <dd className="cifra font-display text-2xl font-semibold">{completo}%</dd>
          <dt className="text-xs text-tenue">tiempo completo</dt>
        </div>
      </dl>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="etiqueta mb-3">Avisos por mes</p>
          <Serie meses={meses} valores={o.serie} />
          {cambio !== null && (
            <p className="mt-3 text-xs text-tenue">
              {cambio >= 0 ? 'Subió' : 'Bajó'} {Math.abs(cambio)}% entre {meses[0]} y{' '}
              {meses[meses.length - 1]}.
            </p>
          )}
        </div>
        <div>
          <p className="etiqueta mb-3">Dónde se publican</p>
          <Barras
            filas={provincias.map(([p, v]) => ({
              etiqueta: provinciaEs(p),
              valor: v.avisos,
            }))}
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="etiqueta mb-3">Ciudades con más avisos</p>
          <ul className="space-y-1.5 text-sm">
            {o.ciudades.slice(0, 6).map((c) => (
              <li key={`${c.ciudad}${c.provincia}`} className="flex justify-between gap-3">
                <span>
                  {c.ciudad} <span className="text-xs text-tenue">{provinciaEs(c.provincia)}</span>
                </span>
                <span className="cifra">{c.avisos}</span>
              </li>
            ))}
            {o.ciudades.length === 0 && <li className="text-tenue">Sin ciudades declaradas.</li>}
          </ul>
        </div>
        <div>
          <p className="etiqueta mb-3">Salario publicado por hora</p>
          {o.salario_hora ? (
            <>
              <p className="cifra font-display text-2xl font-semibold">
                {dineroHora(o.salario_hora.mediana)}
                <span className="text-sm font-normal text-tenue"> mediana</span>
              </p>
              <p className="mt-1 text-sm text-tenue">
                De {dineroHora(o.salario_hora.p25)} a {dineroHora(o.salario_hora.p75)} (la mitad de
                los avisos está en ese rango). Calculado con {o.salario_hora.n} avisos que pagan por
                hora.
              </p>
            </>
          ) : (
            <p className="text-sm text-tenue">
              Hay pocos avisos con salario por hora para calcularlo con respaldo.
            </p>
          )}
        </div>
      </div>
    </Tarjeta>
  )
}
