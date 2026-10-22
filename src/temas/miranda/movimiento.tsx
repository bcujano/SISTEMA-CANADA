'use client'

import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react'

const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const entre = (n: number) => Math.min(1, Math.max(0, n))

/** Llama a `f` en cada cuadro mientras haya scroll o cambio de tamaño; se apaga con «reducir movimiento». */
function alScroll(f: () => void) {
  let c = 0
  const paso = () => {
    c = 0
    f()
  }
  const sc = () => {
    if (!c) c = requestAnimationFrame(paso)
  }
  f()
  window.addEventListener('scroll', sc, { passive: true })
  window.addEventListener('resize', sc)
  return () => {
    window.removeEventListener('scroll', sc)
    window.removeEventListener('resize', sc)
    if (c) cancelAnimationFrame(c)
  }
}

/**
 * Banner negro con letras gigantes que se pisan: cada letra sube o baja a su ritmo y cada línea
 * corre hacia un lado distinto según el avance del scroll.
 */
export function BannerPisado({ lineas, clase = '' }: { lineas: string[]; clase?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || quieto()) return
    return alScroll(() => {
      const r = el.getBoundingClientRect()
      const p = entre((window.innerHeight - r.top) / (window.innerHeight + r.height))
      el.style.setProperty('--p', p.toFixed(3))
    })
  }, [])
  return (
    <div ref={ref} className={`m-banner ${clase}`} role="img" aria-label={lineas.join(' ')}>
      {lineas.map((l, i) => (
        <p key={l} className={`m-bl m-bl-${i}`} aria-hidden>
          {[...l].map((ch, j) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: las letras no cambian de orden
              key={j}
              style={
                { '--k': ((j % 2 ? -1 : 1) * (0.5 + (j % 3) * 0.45)).toFixed(2) } as CSSProperties
              }
            >
              {ch}
            </span>
          ))}
        </p>
      ))}
    </div>
  )
}

/**
 * Recorrido horizontal con scroll pegajoso (solo en pantallas anchas): la página se detiene y el
 * scroll vertical desplaza las tarjetas de lado. En móvil o con «reducir movimiento» quedan apiladas.
 */
export function Horizontal({ children }: { children: ReactNode }) {
  const raiz = useRef<HTMLDivElement>(null)
  const pista = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = raiz.current
    const pi = pista.current
    if (!el || !pi || quieto()) return
    let activo = false
    const apagar = () => {
      el.classList.remove('activo')
      delete el.dataset.fase
      el.style.height = ''
      pi.style.transform = ''
      activo = false
    }
    const quitar = alScroll(() => {
      if (window.innerWidth < 900) {
        if (activo) apagar()
        return
      }
      if (!activo) {
        el.classList.add('activo')
        activo = true
      }
      const recorrido = Math.max(0, pi.scrollWidth - window.innerWidth + 86)
      el.style.height = `${recorrido + window.innerHeight}px`
      const r = el.getBoundingClientRect()
      const p = entre(-r.top / Math.max(1, recorrido))
      pi.style.transform = `translate3d(${(-p * recorrido).toFixed(1)}px,0,0)`
      el.style.setProperty('--h', p.toFixed(3))
      const fase = r.top > 0 ? 'antes' : r.bottom < window.innerHeight ? 'despues' : 'dentro'
      if (el.dataset.fase !== fase) el.dataset.fase = fase
    })
    return () => {
      quitar()
      apagar()
    }
  }, [])
  return (
    <div ref={raiz} className="m-hz">
      <div className="m-hz-marco">
        <div ref={pista} className="m-hz-pista">
          {children}
        </div>
        <div className="m-hz-barra" aria-hidden>
          <i />
        </div>
      </div>
    </div>
  )
}

/** Un brillo cálido que sigue al mouse dentro de la portada. */
export function Brillo({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || quieto()) return
    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
      el.classList.add('con-brillo')
    }
    const salir = () => el.classList.remove('con-brillo')
    el.addEventListener('pointermove', mover)
    el.addEventListener('pointerleave', salir)
    return () => {
      el.removeEventListener('pointermove', mover)
      el.removeEventListener('pointerleave', salir)
    }
  }, [])
  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  )
}
