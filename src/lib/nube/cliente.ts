import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'

/**
 * Cliente de Supabase para el navegador. Usa la llave pública («publishable»): lo que cada persona
 * puede leer o escribir lo decide la seguridad por fila de la base, no esta llave. Next solo
 * incluye las variables NEXT_PUBLIC_ si se escriben completas, por eso van sin atajos.
 */
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const LLAVE =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

/** Sin las variables, el sistema funciona igual pero sin cuentas: todo queda en el dispositivo. */
export const nubeConfigurada = () => Boolean(URL && LLAVE)

let cliente: SupabaseClient | null = null

export function clienteNube(): SupabaseClient | null {
  if (!URL || !LLAVE) return null
  cliente ??= createBrowserClient(URL, LLAVE)
  return cliente
}
