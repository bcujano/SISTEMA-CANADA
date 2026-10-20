import type { SupabaseClient } from '@supabase/supabase-js'
import { registrarConsentimiento } from './caso'

/**
 * Registro e ingreso con correo y contraseña. Las funciones devuelven un resultado con un mensaje
 * para la persona y nunca el error crudo del proveedor.
 */

export const LARGO_MINIMO_CLAVE = 8

export type Resultado =
  | { ok: true /** true si hay que confirmar el correo antes de entrar */; confirmar?: boolean }
  | { ok: false; mensaje: string }

/** Qué falta para que la contraseña sirva; null si está bien. */
export function revisarClave(clave: string): string | null {
  if (clave.length < LARGO_MINIMO_CLAVE) {
    return `La contraseña debe tener al menos ${LARGO_MINIMO_CLAVE} caracteres.`
  }
  if (/^\d+$/.test(clave) || /^[a-z]+$/i.test(clave)) {
    return 'Mezcla letras y números para que sea más difícil de adivinar.'
  }
  return null
}

const MENSAJES: [RegExp, string][] = [
  [/invalid login credentials/i, 'El correo o la contraseña no coinciden.'],
  [
    /already registered|already been registered/i,
    'Ese correo ya tiene cuenta. Ingresa o recupera tu contraseña.',
  ],
  [/rate limit|too many/i, 'Hiciste muchos intentos. Espera unos minutos y vuelve a probar.'],
  [/email not confirmed/i, 'Falta confirmar tu correo. Revisa tu bandeja.'],
  [
    /weak|password/i,
    'Esa contraseña no es válida. Usa al menos 8 caracteres con letras y números.',
  ],
]

const traducir = (mensaje: string) =>
  MENSAJES.find(([patron]) => patron.test(mensaje))?.[1] ??
  'No pudimos completar la acción. Intenta de nuevo en unos minutos.'

export async function registrar(
  c: SupabaseClient,
  datos: { correo: string; clave: string; version_privacidad: string },
): Promise<Resultado> {
  const problema = revisarClave(datos.clave)
  if (problema) return { ok: false, mensaje: problema }
  const { data, error } = await c.auth.signUp({
    email: datos.correo.trim(),
    password: datos.clave,
    options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
  })
  if (error) return { ok: false, mensaje: traducir(error.message) }
  // Con la confirmación de correo apagada hay sesión de inmediato; con ella encendida, no.
  if (!data.session || !data.user) return { ok: true, confirmar: true }
  try {
    await registrarConsentimiento(c, data.user.id, datos.version_privacidad)
  } catch {
    // El consentimiento se vuelve a registrar al entrar si no quedó guardado.
  }
  return { ok: true }
}

export async function entrar(
  c: SupabaseClient,
  datos: { correo: string; clave: string },
): Promise<Resultado> {
  const { error } = await c.auth.signInWithPassword({
    email: datos.correo.trim(),
    password: datos.clave,
  })
  return error ? { ok: false, mensaje: traducir(error.message) } : { ok: true }
}

/** Manda el enlace para elegir una contraseña nueva. Siempre responde igual: no revela si el correo existe. */
export async function pedirRecuperacion(c: SupabaseClient, correo: string): Promise<Resultado> {
  const { error } = await c.auth.resetPasswordForEmail(correo.trim(), {
    redirectTo: `${window.location.origin}/auth/callback?siguiente=/cuenta/clave`,
  })
  if (error && /rate limit|too many/i.test(error.message)) {
    return { ok: false, mensaje: traducir(error.message) }
  }
  return { ok: true }
}

export async function cambiarClave(c: SupabaseClient, clave: string): Promise<Resultado> {
  const problema = revisarClave(clave)
  if (problema) return { ok: false, mensaje: problema }
  const { error } = await c.auth.updateUser({ password: clave })
  return error ? { ok: false, mensaje: traducir(error.message) } : { ok: true }
}
