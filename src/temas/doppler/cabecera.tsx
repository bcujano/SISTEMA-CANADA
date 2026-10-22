'use client'

import Link from 'next/link'
import { useState } from 'react'
import { MARCA } from '@/lib/marca'

export function Asterisco({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

/** Banner superior que se puede cerrar. */
export function Banner() {
  const [abierto, setAbierto] = useState(true)
  if (!abierto) return null
  return (
    <div className="dp-banner">
      <p>
        Acceso por invitación y sin cobro.{' '}
        <Link href="/ingresar" className="dp-lav">
          Crea tu cuenta →
        </Link>
      </p>
      <button type="button" aria-label="Cerrar aviso" onClick={() => setAbierto(false)}>
        ×
      </button>
    </div>
  )
}

/** Cabecera fija de vidrio. */
export function Cabecera() {
  return (
    <header className="dp-cab">
      <div className="dp-cab-in">
        <a href="#inicio" className="dp-logo">
          <Asterisco className="dp-ast" />
          {MARCA}
        </a>
        <nav className="dp-enlaces" aria-label="Principal">
          <a href="#vias">Vías</a>
          <a href="#por-que">Por qué elegirnos</a>
          <a href="#planes">Planes</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <div className="dp-cab-acc">
          <Link href="/puntaje" className="dp-ghost">
            Puntaje gratis
          </Link>
          <Link href="/ingresar" className="dp-ghost dp-borde">
            Crear mi cuenta
          </Link>
        </div>
      </div>
    </header>
  )
}
