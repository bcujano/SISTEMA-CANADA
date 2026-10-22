'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Revelar } from '../comun/revelar'
import { Arce } from './arce'
import { VENTAJAS } from './datos'

type Msg = { de: 'a' | 'yo'; t: string }
const GUION: Msg[] = [
  {
    de: 'a',
    t: 'Hola, soy el asistente virtual automático de Ruta Canadá. Puedes pasar con una persona cuando quieras.',
  },
  { de: 'yo', t: '¿Cuántos puntos tengo hoy?' },
  {
    de: 'a',
    t: 'Eso lo calcula el sistema con las reglas oficiales y te muestra la cuenta y su fuente. Yo no invento números.',
  },
  { de: 'yo', t: '¿Puedo poner más años de experiencia para subir?' },
  {
    de: 'a',
    t: 'No. Falsear información cierra todas las puertas. Te muestro qué sí puedes mejorar de verdad.',
  },
]

/** Chat que se escribe solo en bucle; el botón «Pasar con una persona» responde de verdad. */
export function Asistente() {
  const [n, setN] = useState(GUION.length)
  const [persona, setPersona] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setN(1)
    const id = setInterval(() => setN((x) => (x >= GUION.length + 2 ? 1 : x + 1)), 2200)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="asis-sec" id="asistente">
      <div className="ancho asis-fila">
        <Revelar desde="izq">
          <p className="cap">Tu ventaja</p>
          <h2>Un asistente que conoce tu caso y revisa todas las puertas</h2>
          <ul className="reglas">
            {VENTAJAS.map((v) => (
              <li key={v} className="glow">
                <Arce className="arce-sm" />
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </Revelar>
        <Revelar desde="der" className="chat glow">
          <div className="chat-cab">
            <span className="vivo" aria-hidden />
            <b>Asistente virtual automático</b>
          </div>
          <div className="chat-cuerpo" aria-live="polite">
            {GUION.slice(0, n).map((m) => (
              <p key={m.t} className={`burbuja ${m.de}`}>
                {m.t}
              </p>
            ))}
            {n < GUION.length && (
              <p className="burbuja a escribiendo" aria-hidden>
                <i />
                <i />
                <i />
              </p>
            )}
            {persona && (
              <p className="burbuja a">Listo: te paso con una persona del equipo para seguir.</p>
            )}
          </div>
          <div className="chat-pie">
            <button type="button" className="btn btn-con btn-sm" onClick={() => setPersona(true)}>
              Pasar con una persona
            </button>
            <Link href="/ingresar" className="btn btn-pri btn-sm">
              Probar con mi caso
            </Link>
          </div>
        </Revelar>
      </div>
    </section>
  )
}
