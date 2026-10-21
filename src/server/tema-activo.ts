import 'server-only'
import { CLAVES_AJUSTE, leerAjustes } from './ajustes'

export const CLAVE_TEMA_LANDING = CLAVES_AJUSTE.landing

/** El diseño elegido para la página de inicio; null si no hay cuentas configuradas o no se eligió ninguno. */
export async function temaActivo(): Promise<string | null> {
  const a = await leerAjustes()
  return a[CLAVES_AJUSTE.landing] ?? null
}
