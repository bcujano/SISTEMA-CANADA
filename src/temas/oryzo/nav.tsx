'use client'

import { useEffect, useState } from 'react'

const ITEMS = [
  { id: 'intro', t: 'Intro' },
  { id: 'features', t: 'Features' },
  { id: 'producto', t: 'Product' },
  { id: 'contacto', t: 'Contact' },
]

/** Navegación fija transparente: el punto subrayado sigue a la sección que estás viendo. */
export function Nav({ marca }: { marca: string }) {
  const [activo, setActivo] = useState('intro')
  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActivo(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const i of ITEMS) {
      const el = document.getElementById(i.id)
      if (el) o.observe(el)
    }
    return () => o.disconnect()
  }, [])
  return (
    <>
      <nav className="oz-nav" aria-label="Principal">
        <a href="#intro" className="oz-marca">
          {marca}
        </a>
        <ul>
          {ITEMS.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} className={activo === i.id ? 'activo' : undefined}>
                {i.t}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="oz-vertical" aria-hidden>
        Ruta Canadá 1-Modelo
      </p>
    </>
  )
}
