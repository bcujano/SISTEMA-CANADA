import 'server-only'
import type { DatosLanding } from '@/temas/tipos'
import { cifrasOficiales } from './cifras'
import { leerRondas } from './rondas'

/** Los datos oficiales que muestra cualquier landing. */
export async function datosLanding(): Promise<DatosLanding> {
  const lectura = await leerRondas()
  return {
    rondas: lectura.ok ? lectura.rondas.slice(0, 3) : [],
    rondasTotal: lectura.ok ? lectura.rondas.length : 0,
    copiaDel: lectura.ok && lectura.origen === 'copia' ? lectura.leido_en.slice(0, 10) : null,
    cifras: cifrasOficiales,
  }
}
