'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Pantalla de carga con porcentaje: sube a 100 y se desvanece sola (también por CSS, por si falla JS). */
export function Cargador() {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (quieto()) return
    const t0 = performance.now()
    let id = 0
    const paso = (t: number) => {
      const p = Math.min(1, (t - t0) / 1000)
      setN(Math.round(100 * p))
      if (p < 1) id = requestAnimationFrame(paso)
    }
    id = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <div className="cargador" aria-hidden>
      <span>CARGANDO {String(n).padStart(2, '0')}%</span>
      <i style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  )
}

const ENLACES = [
  ['inicio', 'INICIO'],
  ['como', 'VÍAS'],
  ['datos', 'DATOS'],
  ['planes', 'PLANES'],
] as const

/** Píldora de navegación flotante: marca la sección activa y muestra el avance de la página. */
export function NavPildora() {
  const [activa, setActiva] = useState('inicio')
  const barra = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const o = new IntersectionObserver(
      (e) => {
        for (const x of e) if (x.isIntersecting) setActiva(x.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const [id] of ENLACES) {
      const el = document.getElementById(id)
      if (el) o.observe(el)
    }
    const al = () => {
      const t = document.documentElement
      const p = t.scrollTop / Math.max(1, t.scrollHeight - t.clientHeight)
      barra.current?.style.setProperty('--prog', p.toFixed(3))
    }
    al()
    window.addEventListener('scroll', al, { passive: true })
    return () => {
      o.disconnect()
      window.removeEventListener('scroll', al)
    }
  }, [])
  return (
    <nav className="nav" aria-label="Principal">
      <span className="nav-prog" ref={barra} aria-hidden />
      {ENLACES.map(([id, t]) => (
        <a key={id} href={`#${id}`} className={activa === id ? 'activo' : ''}>
          {t}
        </a>
      ))}
      <Link href="/ingresar" className="nav-cta">
        INGRESAR
      </Link>
    </nav>
  )
}

/** Cursor con brillo, foco de luz en tarjetas (.spot) e inclinación de carteles (.inclina). Solo con puntero fino. */
export function Interaccion() {
  const brillo = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (quieto() || !window.matchMedia('(pointer: fine)').matches) return
    let cuadro = 0
    let ev: PointerEvent | null = null
    const pinta = () => {
      cuadro = 0
      if (!ev) return
      const b = brillo.current
      b?.style.setProperty('transform', `translate3d(${ev.clientX}px, ${ev.clientY}px, 0)`)
      b?.classList.add('on')
      const el = (ev.target as HTMLElement | null)?.closest<HTMLElement>('.spot, .inclina')
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = (ev.clientX - r.left) / r.width
      const y = (ev.clientY - r.top) / r.height
      el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
      el.style.setProperty('--ry', `${((x - 0.5) * 8).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${((0.5 - y) * 6).toFixed(2)}deg`)
    }
    const mueve = (e: PointerEvent) => {
      ev = e
      if (!cuadro) cuadro = requestAnimationFrame(pinta)
    }
    const sale = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.inclina')
      el?.style.setProperty('--rx', '0deg')
      el?.style.setProperty('--ry', '0deg')
    }
    document.addEventListener('pointermove', mueve, { passive: true })
    document.addEventListener('pointerout', sale)
    return () => {
      document.removeEventListener('pointermove', mueve)
      document.removeEventListener('pointerout', sale)
    }
  }, [])
  return <div className="brillo" ref={brillo} aria-hidden />
}
