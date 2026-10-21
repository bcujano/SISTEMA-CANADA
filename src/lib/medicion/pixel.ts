'use client'

import type { NombreEvento } from './eventos'

/**
 * Píxel de Meta: solo se carga si hay un identificador (NEXT_PUBLIC_META_PIXEL_ID) y la persona aceptó la
 * medición. Los eventos del sistema se traducen a los estándar de Meta para que los anuncios optimicen.
 */

export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || ''
export const CLAVE_CONSENTIMIENTO = 'sc.consentimiento_medicion'

type Fbq = (...args: unknown[]) => void
declare global {
  interface Window {
    fbq?: Fbq
  }
}

const ESTANDAR: Partial<Record<NombreEvento, string>> = {
  vista_precios: 'ViewContent',
  clic_cta: 'Lead',
  registro: 'CompleteRegistration',
  paso_estrategia: 'SubmitApplication',
  pago: 'Purchase',
}

export const eventoDePixel = (n: NombreEvento) => ESTANDAR[n]

export function rastrearPixel(estandar: string | undefined, datos?: Record<string, unknown>) {
  if (estandar && typeof window.fbq === 'function') window.fbq('track', estandar, datos ?? {})
}

type FbqCompleto = Fbq & {
  callMethod?: (...args: unknown[]) => void
  queue: unknown[][]
  push: unknown
  loaded: boolean
  version: string
}

/** Carga el píxel (una sola vez) y envía la vista de página. Es el fragmento oficial de Meta, tipado. */
export function cargarPixel() {
  if (!PIXEL_ID || window.fbq) return
  const n = ((...args: unknown[]) => {
    if (n.callMethod) n.callMethod(...args)
    else n.queue.push(args)
  }) as FbqCompleto
  n.push = n
  n.loaded = true
  n.version = '2.0'
  n.queue = []
  window.fbq = n
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(s)
  n('init', PIXEL_ID)
  n('track', 'PageView')
}
