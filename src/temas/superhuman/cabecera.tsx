'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { MARCA } from '@/lib/marca'
import { Arce } from './foto'

/** Cabecera pegajosa y transparente; el borde inferior aparece al bajar. */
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
          <a href="#puertas">Puertas</a>
          <a href="#suite">Herramientas</a>
          <a href="#datos">Datos</a>
          <a href="#planes">Planes</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <Link href="/ingresar" className="s-boton s-boton-chico">
          Crear mi cuenta
        </Link>
      </div>
    </header>
  )
}
