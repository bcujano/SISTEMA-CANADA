import 'server-only'
import { createClient } from '@supabase/supabase-js'

export const CLAVE_TEMA_LANDING = 'tema_landing'

/** El diseño elegido para la página de inicio; null si no hay cuentas configuradas o no se eligió ninguno. */
export async function temaActivo(): Promise<string | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const llave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!url || !llave) return null
  try {
    const db = createClient(url, llave, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
    const { data } = await db
      .from('ajustes_sitio')
      .select('valor')
      .eq('clave', CLAVE_TEMA_LANDING)
      .maybeSingle()
    return typeof data?.valor === 'string' ? data.valor : null
  } catch {
    return null
  }
}
