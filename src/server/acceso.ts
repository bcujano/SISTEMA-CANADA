import 'server-only'
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js'
import { puedeUsarAsistente } from '@/lib/asistente/acceso'
import type { DatosCaso } from '@/lib/asistente/contexto'
import { hayLlaveDeIA } from './modelo'

/**
 * Puerta común de las funciones con IA: identifica a la persona con su propia sesión, comprueba su
 * plan y su consentimiento, y cuenta lo que ya usó hoy. Todo lo que lee pasa por la seguridad por
 * fila de la base: solo ve lo suyo.
 */

export type Falla = { ok: false; estado: number; mensaje: string }
export type Acceso = {
  ok: true
  db: SupabaseClient
  usuario: User
  /** Rol de la persona; el equipo puede usar proveedores gratuitos de prueba con sus propios datos. */
  rol: string | null
  datos: DatosCaso
  hoy: string
}

export const falla = (estado: number, mensaje: string): Falla => ({ ok: false, estado, mensaje })

function clienteDeLaPersona(token: string): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const llave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!url || !llave) return null
  return createClient(url, llave, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

export async function autorizar(token: string): Promise<Acceso | Falla> {
  if (!hayLlaveDeIA()) {
    return falla(
      503,
      'El asistente está apagado en este momento. El equipo lo activa al configurarlo.',
    )
  }
  const db = clienteDeLaPersona(token)
  if (!db) return falla(503, 'Las cuentas no están configuradas.')

  const { data: sesion } = await db.auth.getUser(token)
  const usuario = sesion.user
  if (!usuario) return falla(401, 'Tu sesión venció. Vuelve a ingresar.')

  const [perfil, suscripcion, caso] = await Promise.all([
    db.from('perfiles').select('rol').eq('id', usuario.id).maybeSingle(),
    db.from('suscripciones').select('plan, vence_en').eq('usuario_id', usuario.id).maybeSingle(),
    db
      .from('casos')
      .select('datos')
      .is('eliminado_en', null)
      .order('creado_en', { ascending: true })
      .limit(1)
      .maybeSingle(),
  ])
  const hoy = new Date().toISOString().slice(0, 10)
  if (!puedeUsarAsistente(perfil.data?.rol, suscripcion.data, hoy)) {
    return falla(403, 'Esta función es parte del plan Ruta.')
  }
  const datos = (caso.data?.datos ?? {}) as DatosCaso
  if (datos.consentimiento_asistente !== true) {
    return falla(403, 'Antes de usar la IA debes aceptar cómo usa tus datos.')
  }
  return { ok: true, db, usuario, rol: perfil.data?.rol ?? null, datos, hoy }
}

/** El equipo (super admin y admin) usa el sistema con sus propios datos de prueba. */
export const esEquipo = (rol: string | null) => rol === 'super_admin' || rol === 'admin'

export type TipoUso = 'chat' | 'estrategia' | 'curriculo'

/** Cuántas veces usó la función hoy. Si no se puede contar, falla: sin cuenta no hay tope. */
export async function usadasHoy(a: Acceso, tipo: TipoUso): Promise<number | Falla> {
  const { count, error } = await a.db
    .from('uso_asistente')
    .select('id', { count: 'exact', head: true })
    .eq('tipo', tipo)
    .gte('creado_en', `${a.hoy}T00:00:00Z`)
  if (error) {
    console.error('acceso: no se pudo contar el uso', error.code)
    return falla(503, 'Falta aplicar una actualización de la base de datos. Avisa al equipo.')
  }
  return count ?? 0
}

export async function registrarUso(a: Acceso, tipo: TipoUso, entrada: number, salida: number) {
  await a.db
    .from('uso_asistente')
    .insert({ usuario_id: a.usuario.id, tipo, tokens_entrada: entrada, tokens_salida: salida })
}
