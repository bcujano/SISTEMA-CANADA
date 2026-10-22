'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ahorroAnual, PLANES, type Plan } from '@/lib/planes'
import { Taza } from './ilustraciones'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`
const OPCIONES = [1, 3, 6, 12]

/** Ventana interactiva: eliges cuántos meses de Ruta y el total cambia en vivo. Con popovers de actividad. */
export function Apoyo({ avisos }: { avisos: string[] }) {
  const ruta = (PLANES.find((p) => p.id === 'ruta') ?? PLANES[0]) as Plan
  const explorar = PLANES[0] as Plan
  const [meses, setMeses] = useState(3)
  const total = meses === 12 ? ruta.anual : ruta.mensual * meses
  const ahorro = meses === 12 ? ahorroAnual(ruta) : 0
  return (
    <div className="cf-apoyo-caja">
      {avisos.map((t, i) => (
        <span key={t} className={`cf-pop cf-pop-${i}`} style={{ '--i': i } as React.CSSProperties}>
          <span className="cf-pop-punto" />
          {t}
        </span>
      ))}
      <div className="cf-modal" data-brillo>
        <div className="cf-modal-cab">
          <Taza className="cf-modal-taza" />
          <div>
            <p className="cf-etiqueta">Plan {ruta.nombre}</p>
            <h3>Elige cuántos meses</h3>
          </div>
        </div>
        <fieldset className="cf-meses">
          <legend className="cf-peq">Meses de acceso</legend>
          {OPCIONES.map((m) => (
            <label key={m} className={m === meses ? 'cf-on' : ''}>
              <input type="radio" name="meses" checked={m === meses} onChange={() => setMeses(m)} />
              <span className="cf-meses-n">{m}</span>
              <span>{m === 1 ? 'mes' : 'meses'}</span>
            </label>
          ))}
        </fieldset>
        <p className="cf-total" aria-live="polite">
          <span className="cf-peq">Total de lanzamiento</span>
          <b key={total}>{usd(total)}</b>
          {ahorro > 0 && (
            <span className="cf-ahorro">Ahorras {usd(ahorro)} frente al pago mensual</span>
          )}
        </p>
        <ul className="cf-incluye">
          {ruta.incluye.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <Link href="/ingresar" className="cf-apoyo" data-evento="clic_cta:cafe_plan">
          Empezar con mi plan
        </Link>
        <p className="cf-peq cf-centro">
          Hoy el acceso es por invitación y entras sin pagar; se avisa con tiempo antes de cobrar.
          Si solo quieres mirar, <b>{explorar.nombre}</b> es{' '}
          {explorar.anual === 0 ? 'gratis' : usd(explorar.anual)}.
        </p>
      </div>
    </div>
  )
}
