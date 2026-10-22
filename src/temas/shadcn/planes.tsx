'use client'

import { Check } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { Revelar } from '../comun/revelar'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

/** Planes con interruptor mensual / anual que cambia los precios. */
export function Planes() {
  const [anual, setAnual] = useState(true)
  return (
    <section className="planes-sec" id="planes">
      <div className="ancho">
        <Revelar>
          <p className="cap">Planes</p>
          <h2>Menos de lo que cuesta equivocarte una sola vez</h2>
          <p className="sub">
            Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se
            avisa con tiempo antes de cobrar.
          </p>
          <div className="seg">
            <button type="button" aria-pressed={!anual} onClick={() => setAnual(false)}>
              Mensual
            </button>
            <button type="button" aria-pressed={anual} onClick={() => setAnual(true)}>
              Anual
            </button>
          </div>
        </Revelar>
        <div className="rejilla dos">
          {PLANES.map((p, i) => (
            <Revelar
              key={p.id}
              retraso={i * 0.12}
              className={`plan glow${p.destacado ? ' dest' : ''}`}
            >
              <div className="fila">
                <h3>{p.nombre}</h3>
                {p.destacado && <span className="badge b-solido">El que más se usa</span>}
              </div>
              <p className="nota">{p.para}</p>
              {p.anual === 0 ? (
                <p className="valor">Gratis</p>
              ) : (
                <>
                  <p className="valor">
                    {usd(anual ? p.anual : p.mensual)} <small>{anual ? 'al año' : 'al mes'}</small>
                  </p>
                  <p className="nota">
                    {anual
                      ? `≈ ${usd(porDia(p))} al día · pagando al año ahorras ${usd(ahorroAnual(p))}.`
                      : `O ${usd(p.anual)} al año: ahorras ${usd(ahorroAnual(p))}.`}
                  </p>
                </>
              )}
              <ul className="lista">
                {p.incluye.map((x) => (
                  <li key={x}>
                    <Check size={14} aria-hidden /> {x}
                  </li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                data-evento={`clic_cta:plan_${p.id}`}
                className={`btn ${p.destacado ? 'btn-pri' : 'btn-con'}`}
              >
                {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
              </Link>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
