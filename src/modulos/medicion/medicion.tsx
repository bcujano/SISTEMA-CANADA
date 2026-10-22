'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { CLAVE_CONSENTIMIENTO, cargarPixel } from '@/lib/medicion/pixel'
import { registrar } from '@/lib/medicion/registrar'

/** Páginas públicas del embudo y su evento de vista. Las demás son del sistema y no cuentan como visita. */
const VISTAS: Record<string, 'vista_inicio' | 'vista_pagina'> = {
  '/': 'vista_inicio',
  '/garantia': 'vista_pagina',
  '/como-usar': 'vista_pagina',
  '/puntaje': 'vista_pagina',
  '/ingresar': 'vista_pagina',
}

const decision = () => {
  try {
    return localStorage.getItem(CLAVE_CONSENTIMIENTO)
  } catch {
    return null
  }
}

/**
 * Medición de toda la aplicación: vistas de las páginas públicas, clics en los botones marcados con
 * `data-evento="clic_cta:donde"`, llegada a los planes y, si hay píxel de Meta, su carga con permiso.
 */
export function Medicion({ pixelId }: { pixelId: string }) {
  const ruta = usePathname()
  const [pregunta, setPregunta] = useState(false)

  useEffect(() => {
    const d = decision()
    if (pixelId && d === 'si') cargarPixel(pixelId)
    if (pixelId && d === null) setPregunta(true)
  }, [pixelId])

  useEffect(() => {
    const vista = VISTAS[ruta]
    if (vista) registrar(vista, {}, { unaVez: 'visita' })
    if (ruta === '/puntaje') registrar('uso_puntaje', {}, { unaVez: 'visita' })
  }, [ruta])

  // Clics en los botones de la landing marcados con data-evento.
  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      const marca = (e.target as Element | null)
        ?.closest('[data-evento]')
        ?.getAttribute('data-evento')
      if (!marca) return
      const [nombre, donde] = marca.split(':')
      if (nombre === 'clic_cta') registrar('clic_cta', { donde: donde ?? '' })
    }
    document.addEventListener('click', alClic)
    return () => document.removeEventListener('click', alClic)
  }, [])

  // Llegada a los planes: la sección de precios entra en pantalla.
  // biome-ignore lint/correctness/useExhaustiveDependencies: se vuelve a buscar la sección al cambiar de página
  useEffect(() => {
    const planes = document.getElementById('planes')
    if (!planes) return
    const o = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((x) => x.isIntersecting)) {
          registrar('vista_precios', {}, { unaVez: 'visita' })
          o.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    o.observe(planes)
    return () => o.disconnect()
  }, [ruta])

  function elegir(acepta: boolean) {
    try {
      localStorage.setItem(CLAVE_CONSENTIMIENTO, acepta ? 'si' : 'no')
    } catch {
      // Sin almacenamiento: la decisión vale solo para esta visita.
    }
    setPregunta(false)
    if (acepta) cargarPixel(pixelId)
  }

  if (!pregunta) return null
  return (
    <div
      role="dialog"
      aria-label="Medición de anuncios"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-borde bg-superficie p-4 shadow-tarjeta print:hidden"
    >
      <p className="text-sm">
        Usamos una herramienta de Meta para medir si nuestros anuncios sirven. No es necesaria para
        usar el sistema.{' '}
        <Link href="/privacidad" className="underline">
          Más información
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => elegir(true)}
          className="min-h-10 rounded-xl bg-acento px-4 text-sm font-semibold text-acento-tinta"
        >
          Aceptar
        </button>
        <button
          type="button"
          onClick={() => elegir(false)}
          className="min-h-10 rounded-xl border border-borde px-4 text-sm font-semibold"
        >
          Solo lo necesario
        </button>
      </div>
    </div>
  )
}
