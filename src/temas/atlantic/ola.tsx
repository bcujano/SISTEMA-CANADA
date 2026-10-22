'use client'

import { useEffect, useRef } from 'react'

const COLUMNAS = 110
const FILAS = 38

/**
 * Miles de puntos cobalto que forman olas orgánicas y constelaciones. Se anima con
 * requestAnimationFrame, se pausa fuera de pantalla y con reduced-motion dibuja un solo cuadro.
 */
export function Ola() {
  const lienzo = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = lienzo.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx) return
    const lienzoSeguro = c
    const contexto = ctx
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let ancho = 0
    let alto = 0
    let raf = 0
    let visible = true
    let t = 0

    function medir() {
      const caja = lienzoSeguro.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      ancho = caja.width
      alto = caja.height
      lienzoSeguro.width = Math.round(ancho * dpr)
      lienzoSeguro.height = Math.round(alto * dpr)
      contexto.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function dibujar() {
      contexto.clearRect(0, 0, ancho, alto)
      contexto.fillStyle = '#1f58f2'
      const paso = ancho / (COLUMNAS - 1)
      const base = alto * 0.58
      for (let f = 0; f < FILAS; f++) {
        const p = f / (FILAS - 1)
        const hondo = 0.25 + p * 0.75
        for (let i = 0; i < COLUMNAS; i++) {
          const x = i * paso
          const u = i / COLUMNAS
          const onda =
            Math.sin(u * 7 + t * 0.7 + p * 2.4) * 46 +
            Math.sin(u * 17 - t * 0.5 + p * 5) * 18 +
            Math.cos(u * 3.2 + t * 0.3) * 60
          const y = base + (f - FILAS * 0.45) * 17 * hondo + onda * hondo
          if (y < 0 || y > alto) continue
          const r = 0.7 + hondo * 1.15 + Math.max(0, Math.sin(u * 23 + p * 9 + t)) * 0.6
          contexto.globalAlpha = 0.25 + hondo * 0.7
          contexto.fillRect(x - r, y - r, r * 2, r * 2)
        }
      }
      contexto.globalAlpha = 1
    }

    function cuadro() {
      t += 0.012
      dibujar()
      if (visible && !media.matches) raf = requestAnimationFrame(cuadro)
    }

    function arrancar() {
      cancelAnimationFrame(raf)
      if (media.matches) dibujar()
      else if (visible) raf = requestAnimationFrame(cuadro)
    }

    medir()
    dibujar()
    arrancar()
    const ro = new ResizeObserver(() => {
      medir()
      dibujar()
    })
    ro.observe(lienzoSeguro)
    const io = new IntersectionObserver(([e]) => {
      visible = e?.isIntersecting ?? true
      arrancar()
    })
    io.observe(lienzoSeguro)
    media.addEventListener('change', arrancar)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      media.removeEventListener('change', arrancar)
    }
  }, [])

  return <canvas ref={lienzo} className="atl-ola" aria-hidden />
}
