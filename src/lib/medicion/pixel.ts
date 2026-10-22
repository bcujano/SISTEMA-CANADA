'use client'

import type { NombreEvento } from './eventos'

/**
 * Píxel de Meta: solo se carga si hay un identificador (se configura en Equipo → Configuración) y la persona aceptó la
 * medición. Los eventos del sistema se traducen a los estándar de Meta para que los anuncios optimicen.
 */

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

const cookie = (nombre: string) =>
  document.cookie
    .split('; ')
    .find((c) => c.startsWith(`${nombre}=`))
    ?.slice(nombre.length + 1)

/**
 * Envía el evento al píxel y, con el mismo identificador, al servidor (API de conversiones) para que Meta
 * no lo cuente dos veces. Solo se llama si la persona aceptó la medición y el píxel está cargado.
 */
export function rastrearPixel(estandar: string | undefined, datos?: Record<string, unknown>) {
  if (!estandar || typeof window.fbq !== 'function') return
  const id = crypto.randomUUID()
  window.fbq('track', estandar, datos ?? {}, { eventID: id })
  try {
    void fetch('/api/meta', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        nombre: estandar,
        id,
        url: window.location.href.split('#')[0],
        fbp: cookie('_fbp'),
        fbc: cookie('_fbc'),
      }),
    })
  } catch {
    // Medir nunca debe romper la pantalla.
  }
}

type FbqCompleto = Fbq & {
  callMethod?: (...args: unknown[]) => void
  queue: unknown[][]
  push: unknown
  loaded: boolean
  version: string
}

/** Carga el píxel (una sola vez) y envía la vista de página. Es el fragmento oficial de Meta, tipado. */
export function cargarPixel(id: string) {
  if (!id || window.fbq) return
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
  n('init', id)
  n('track', 'PageView')
}
