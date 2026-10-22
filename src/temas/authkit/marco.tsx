'use client'

import Link from 'next/link'
import { type ReactNode, useEffect, useState } from 'react'
import { MARCA } from '@/lib/marca'
import { Arce } from './arce'
import { grotesk, inter, mono } from './fuente'

/** Raíz de la página: guarda el modo claro/oscuro y lo aplica a todo el diseño. */
export function Marco({ children }: { children: ReactNode }) {
  const [claro, setClaro] = useState(false)
  const [alto, setAlto] = useState(false)
  useEffect(() => {
    try {
      if (localStorage.getItem('authkit-tema') === 'claro') setClaro(true)
    } catch {}
    const f = () => setAlto(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const cambiar = () => {
    setClaro((c) => {
      try {
        localStorage.setItem('authkit-tema', c ? 'oscuro' : 'claro')
      } catch {}
      return !c
    })
  }
  return (
    <div
      className={`authkit ${grotesk.variable} ${inter.variable} ${mono.variable}`}
      data-tema={claro ? 'claro' : 'oscuro'}
    >
      <nav className={`nav${alto ? ' nav-alta' : ''}`} aria-label="Principal">
        <Link href="/" className="logo">
          <Arce className="arce-sm" /> {MARCA}
        </Link>
        <div className="nav-der">
          <a href="#planes" className="nav-ln">
            Planes
          </a>
          <Link href="/puntaje" className="nav-ln">
            Puntaje
          </Link>
          <Link href="/ingresar" className="nav-ln">
            Ingresar
          </Link>
          <button
            type="button"
            className="inter"
            role="switch"
            aria-checked={claro}
            aria-label="Modo claro"
            onClick={cambiar}
          >
            <span className="inter-sol" aria-hidden>
              ☀
            </span>
            <i>
              <b />
            </i>
            <span className="inter-luna" aria-hidden>
              ☾
            </span>
          </button>
          <Link href="/ingresar" className="btn btn-solido btn-sm">
            Crear mi cuenta
          </Link>
        </div>
      </nav>
      {children}
    </div>
  )
}
