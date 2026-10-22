'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { Revelar } from '../comun/revelar'

const DIAS = Array.from({ length: VENTANA_DIAS }, (_, i) => `d${i + 1}`)

/** Simulador de las condiciones: marca días y mueve contactos para ver qué pide el sistema. */
export function Garantia() {
  const [dias, setDias] = useState<Set<number>>(new Set())
  const [contactos, setContactos] = useState(0)
  const cumpleDias = dias.size >= DIAS_ACTIVOS_MIN
  const cumpleContactos = contactos >= CONTACTOS_MIN

  return (
    <section className="gar-sec" id="garantia">
      <div className="ancho gar-fila">
        <Revelar desde="izq">
          <p className="cap">Garantía de {VENTANA_DIAS} días</p>
          <h2>Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.</h2>
          <p className="sub">
            No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
            herramienta funciona cuando la usas a fondo.
          </p>
          <ul className="lista">
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
          </ul>
          <Link href="/garantia" className="btn btn-con">
            Leer las condiciones
          </Link>
        </Revelar>
        <Revelar desde="der" className="sim glow">
          <p className="cap">Pruébalo: marca los días que trabajaste</p>
          <div className="dias">
            {DIAS.map((_, i) => (
              <button
                key={DIAS[i]}
                type="button"
                aria-pressed={dias.has(i)}
                aria-label={`Día ${i + 1}`}
                className={dias.has(i) ? 'on' : ''}
                onClick={() =>
                  setDias((s) => {
                    const n = new Set(s)
                    if (!n.delete(i)) n.add(i)
                    return n
                  })
                }
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="barra" role="img" aria-label="Días activos">
            <i style={{ width: `${Math.min(100, (dias.size / DIAS_ACTIVOS_MIN) * 100)}%` }} />
          </div>
          <p className={`nota${cumpleDias ? ' ok' : ''}`}>
            {dias.size} de {DIAS_ACTIVOS_MIN} días activos {cumpleDias ? '· cumplido' : ''}
          </p>
          <label className="campo">
            <span>Empleadores contactados: {contactos}</span>
            <input
              type="range"
              min={0}
              max={Math.round(CONTACTOS_MIN * 1.2)}
              step={10}
              value={contactos}
              onChange={(e) => setContactos(Number(e.target.value))}
            />
          </label>
          <p className={`nota${cumpleContactos ? ' ok' : ''}`}>
            Mínimo {CONTACTOS_MIN} {cumpleContactos ? '· cumplido' : ''}
          </p>
          <p className="nota">Es un ejemplo para entender las condiciones, no tu caso real.</p>
        </Revelar>
      </div>
    </section>
  )
}
