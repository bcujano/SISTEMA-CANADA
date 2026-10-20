/**
 * Quién puede usar el asistente: el equipo y los profesionales aliados siempre; el resto, con el plan
 * Ruta vigente. El rol y la suscripción los lee el servidor de la base, nunca de lo que envía el navegador.
 */
export type Suscripcion = { plan: string; vence_en: string | null } | null

const ROLES_CON_ACCESO = new Set(['super_admin', 'admin', 'profesional'])

export function puedeUsarAsistente(
  rol: string | null | undefined,
  suscripcion: Suscripcion | undefined,
  hoy: string,
): boolean {
  if (rol && ROLES_CON_ACCESO.has(rol)) return true
  if (suscripcion?.plan !== 'ruta') return false
  return suscripcion.vence_en === null || suscripcion.vence_en.slice(0, 10) >= hoy
}
