'use client'

import { useEffect, useRef, useState } from 'react'

/** Un número que sube desde 0 hasta `valor` cuando entra en pantalla. Con «reducir movimiento» se muestra directo. */
export function Contador({ valor, duracion = 1400 }: { valor: number; duracion?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(valor)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setN(0)
    const o = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return
      o.disconnect()
      const t0 = performance.now()
      const paso = (t: number) => {
        const p = Math.min(1, (t - t0) / duracion)
        setN(Math.round(valor * (1 - (1 - p) ** 3)))
        if (p < 1) requestAnimationFrame(paso)
      }
      requestAnimationFrame(paso)
    })
    o.observe(el)
    return () => o.disconnect()
  }, [valor, duracion])
  return <span ref={ref}>{n.toLocaleString('es')}</span>
}
