'use client'

import { clienteNube } from '../nube/cliente'
import { type Fuente, fuenteDeUrl, type NombreEvento } from './eventos'
import { eventoDePixel, rastrearPixel } from './pixel'

/**
 * Registra eventos del embudo desde el navegador. Sin correo ni IP: solo un identificador aleatorio
 * guardado en este navegador y la fuente de la primera visita (el anuncio de origen). Nunca interrumpe
 * la pantalla: si algo falla, no pasa nada.
 */

const CLAVE_VISITANTE = 'sc.vid'
const CLAVE_FUENTE = 'sc.fuente'

function leer(clave: string) {
  try {
    return localStorage.getItem(clave)
  } catch {
    return null
  }
}
function escribir(clave: string, valor: string) {
  try {
    localStorage.setItem(clave, valor)
  } catch {
    // Sin almacenamiento: el evento se registra igual, con un identificador nuevo cada vez.
  }
}

export function visitante(): string {
  let id = leer(CLAVE_VISITANTE)
  if (!id) {
    id = crypto.randomUUID()
    escribir(CLAVE_VISITANTE, id)
  }
  return id
}

/** La fuente de la primera visita se guarda y no se pisa: así cada evento posterior sabe de qué anuncio vino. */
export function fuente(): Fuente {
  const guardada = leer(CLAVE_FUENTE)
  if (guardada) {
    try {
      return JSON.parse(guardada) as Fuente
    } catch {
      // Dato dañado: se vuelve a calcular.
    }
  }
  const f = fuenteDeUrl(window.location.search, document.referrer)
  // Una visita directa también se guarda, para no tomar como «anuncio» una página interna después.
  escribir(CLAVE_FUENTE, JSON.stringify(f))
  return f
}

/** Eventos que se registran una sola vez por visita (las vistas) o por navegador (los pasos). */
function yaRegistrado(clave: string, almacen: Storage) {
  try {
    if (almacen.getItem(clave)) return true
    almacen.setItem(clave, '1')
  } catch {
    // Sin almacenamiento: se acepta el duplicado.
  }
  return false
}

export function registrar(
  nombre: NombreEvento,
  datos: Record<string, string | number | boolean> = {},
  opciones: { unaVez?: 'visita' | 'navegador' } = {},
) {
  try {
    if (opciones.unaVez) {
      const clave = `sc.ev.${nombre}.${opciones.unaVez === 'visita' ? window.location.pathname : ''}`
      const almacen = opciones.unaVez === 'visita' ? sessionStorage : localStorage
      if (yaRegistrado(clave, almacen)) return
    }
    const cliente = clienteNube()
    const id = visitante()
    const origen = fuente()
    const ruta = window.location.pathname.slice(0, 200)
    rastrearPixel(eventoDePixel(nombre), nombre === 'clic_cta' ? datos : undefined)
    if (!cliente) return
    void (async () => {
      const { data } = await cliente.auth.getSession()
      await cliente.from('medicion').insert({
        visitante: id,
        usuario_id: data.session?.user.id ?? null,
        nombre,
        ruta,
        fuente: origen,
        datos,
      })
    })().catch(() => undefined)
  } catch {
    // La medición nunca debe romper la pantalla.
  }
}
