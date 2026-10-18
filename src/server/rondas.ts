import 'server-only'
import { readFile } from 'node:fs/promises'
import { FUENTE_RONDAS } from '@/lib/reglas/datos/fuentes'
import { leerFeed, type Ronda } from '@/lib/rondas'

export type LecturaRondas =
  | { ok: true; rondas: Ronda[]; leido_en: string }
  | { ok: false; error: string; leido_en: string }

/**
 * Trae el feed oficial y lo guarda en caché una hora: las rondas salen en días hábiles y no hace
 * falta pedirle a IRCC en cada visita. Si falla, se devuelve el error para que la pantalla diga
 * que el dato no está disponible en lugar de mostrar algo viejo como si fuera nuevo.
 */
export async function leerRondas(): Promise<LecturaRondas> {
  const leido_en = new Date().toISOString()
  // Solo en desarrollo: leer un archivo local cuando la red no llega a canada.ca (contenedores).
  const local = process.env.NODE_ENV !== 'production' ? process.env.RONDAS_ARCHIVO_LOCAL : undefined
  if (local) {
    return { ok: true, rondas: leerFeed(JSON.parse(await readFile(local, 'utf8'))), leido_en }
  }
  try {
    const respuesta = await fetch(FUENTE_RONDAS.url, {
      next: { revalidate: 3600 },
      headers: { Accept: 'application/json' },
    })
    if (!respuesta.ok) return { ok: false, error: `IRCC respondió ${respuesta.status}`, leido_en }
    return { ok: true, rondas: leerFeed(await respuesta.json()), leido_en }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Error desconocido', leido_en }
  }
}
