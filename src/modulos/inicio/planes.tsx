import { Check } from 'lucide-react'
import { Enlace, Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

/** Precios de lanzamiento. Hoy el acceso es por invitación y sin cobro. */
export function Planes() {
  return (
    <section id="planes" className="scroll-mt-8 py-16">
      <Etiqueta>Planes</Etiqueta>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Menos de lo que cuesta equivocarte una sola vez
      </h2>
      <p className="mt-3 max-w-2xl text-tenue">
        Estamos en acceso por invitación: hoy entras sin pagar. Estos son los precios de lanzamiento
        y se avisa con tiempo antes de cobrar.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {PLANES.map((p) => (
          <Tarjeta
            key={p.id}
            className={p.destacado ? 'border-acento ring-1 ring-acento' : undefined}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-2xl font-semibold">{p.nombre}</h3>
              {p.destacado && (
                <span className="rounded-full bg-acento-suave px-3 py-1 text-xs font-semibold text-acento">
                  El que más se usa
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-tenue">{p.para}</p>
            {p.anual === 0 ? (
              <p className="cifra mt-5 font-display text-4xl font-semibold">Gratis</p>
            ) : (
              <div className="mt-5">
                <p className="cifra font-display text-4xl font-semibold">
                  {usd(p.anual)}
                  <span className="text-base font-normal text-tenue"> al año</span>
                </p>
                <p className="mt-1 text-sm text-tenue">
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                  {usd(ahorroAnual(p))}.
                </p>
              </div>
            )}
            <ul className="mt-5 space-y-2">
              {p.incluye.map((x) => (
                <li key={x} className="flex gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
            <Enlace
              href="/ingresar"
              data-evento={`clic_cta:plan_${p.id}`}
              variante={p.destacado ? 'primario' : 'secundario'}
              className="mt-6 w-full"
            >
              {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
            </Enlace>
          </Tarjeta>
        ))}
      </div>
    </section>
  )
}
