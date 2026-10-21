import type { Rol } from './nube/sesion'

export type PlanId = 'explorar' | 'ruta'

export type PersonaAdmin = {
  id: string
  correo: string | null
  rol: Rol
  creado_en: string
  plan: PlanId
  /** Origen y duración con que se concedió el plan, si se cambió en esta pantalla. */
  opcionPlan?: 'explorar' | 'ruta_invitado' | 'ruta_prueba' | 'ruta_mes' | 'ruta_anio'
}

export const NOMBRE_ROL: Record<Rol, string> = {
  super_admin: 'Super administrador',
  admin: 'Administrador',
  profesional: 'Profesional aliado',
  usuario: 'Usuario',
}

/** Cuántas personas hay de cada rol, para la fila de resumen del panel. */
export function contarPorRol(personas: PersonaAdmin[]) {
  const cuenta: Record<Rol, number> = { super_admin: 0, admin: 0, profesional: 0, usuario: 0 }
  for (const p of personas) cuenta[p.rol] += 1
  return cuenta
}

/** Filtra por correo, sin tildes ni mayúsculas. */
export function buscarPersonas(personas: PersonaAdmin[], texto: string) {
  const q = texto.trim().toLowerCase()
  return q === '' ? personas : personas.filter((p) => (p.correo ?? '').toLowerCase().includes(q))
}

/** Personas con el plan Ruta concedido, para la fila de resumen del panel. */
export const conRuta = (personas: PersonaAdmin[]) =>
  personas.filter((p) => p.plan === 'ruta').length
