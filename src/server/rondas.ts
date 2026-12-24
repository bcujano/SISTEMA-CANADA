import 'server-only'
import { readFile } from 'node:fs/promises'
import { FUENTE_RONDAS } from '@/lib/reglas/datos/fuentes'
import { leerFeed, type Ronda } from '@/lib/rondas'
import copia from '../../public/datos/rondas.json'

export type LecturaRondas =
  | {
      ok: true
      rondas: Ronda[]
      /** Cuándo se leyeron estos datos: ahora si son en vivo, o la fecha de la copia guardada. */
      leido_en: string
      origen: 'en_vivo' | 'copia'
    }
  | { ok: false; error: string; leido_en: string }

/**
 * Trae el feed oficial y lo guarda en caché una hora: las rondas salen en días hábiles y no hace
 * falta pedirle a IRCC en cada visita. Si IRCC no responde, se usa la última copia validada
 * (la actualiza la lectura semanal) y la pantalla dice de qué fecha es: nunca se muestra un dato
 * viejo como si fuera nuevo.
 */
export async function leerRondas(): Promise<LecturaRondas> {
  const leido_en = new Date().toISOString()
  // Solo en desarrollo: leer un archivo local cuando la red no llega a canada.ca (contenedores).
  const local = process.env.NODE_ENV !== 'production' ? process.env.RONDAS_ARCHIVO_LOCAL : undefined
  if (local) {
    return {
      ok: true,
      rondas: leerFeed(JSON.parse(await readFile(local, 'utf8'))),
      leido_en,
      origen: 'en_vivo',
    }
  }
  let motivo = ''
  try {
    const respuesta = await fetch(FUENTE_RONDAS.url, {
      next: { revalidate: 3600 },
      // Algunas protecciones de sitios oficiales rechazan peticiones sin identificación.
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; lector-rondas)',
      },
      signal: AbortSignal.timeout(10_000),
    })
    if (respuesta.ok) {
      return { ok: true, rondas: leerFeed(await respuesta.json()), leido_en, origen: 'en_vivo' }
    }
    motivo = `IRCC respondió ${respuesta.status}`
  } catch (e) {
    motivo = e instanceof Error ? e.message : 'Error desconocido'
  }
  console.warn('rondas: sin lectura en vivo, se usa la copia', motivo)
  const rondas = copia.rondas as Ronda[]
  if (rondas.length > 0) {
    return { ok: true, rondas, leido_en: copia.leido_en, origen: 'copia' }
  }
  return { ok: false, error: motivo, leido_en }
}
