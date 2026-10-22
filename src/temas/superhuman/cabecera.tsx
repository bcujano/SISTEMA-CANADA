'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { MARCA } from '@/lib/marca'
import { Arce } from './foto'

/** Cabecera pegajosa y de vidrio; el borde y el fondo aparecen al bajar. */
export function Cabecera() {
  const [bajo, setBajo] = useState(false)

  useEffect(() => {
    const alScroll = () => setBajo(window.scrollY > 8)
    alScroll()
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => window.removeEventListener('scroll', alScroll)
  }, [])

  return (
    <header className="s-cabecera" data-bajo={bajo}>
      <div className="s-cabecera-int">
        <Link href="/" className="s-logo">
          <Arce className="s-logo-arce" />
          {MARCA}
        </Link>
        <nav className="s-enlaces" aria-label="Principal">
          <a href="#pasos">Cómo funciona</a>
          <a href="#suite">Herramientas</a>
          <a href="#datos">Datos</a>
          <a href="#planes">Planes</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <div className="s-cab-der">
          <Link href="/ingresar" className="s-ingresar">
            Ingresar
          </Link>
          <Link href="/ingresar" className="s-boton s-boton-chico">
            Crear mi cuenta
          </Link>
        </div>
      </div>
    </header>
  )
}
