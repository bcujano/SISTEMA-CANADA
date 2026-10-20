import type { SupabaseClient } from '@supabase/supabase-js'

/**
 * El caso de una persona guarda todo lo que ella declara en `casos.datos` (JSON): su perfil, sus
 * ocupaciones y su lista de empleadores. Cada clave se guarda por separado para no pisar las
 * demás. La seguridad por fila de la base garantiza que solo ella ve y cambia su caso.
 */

export type DatosCaso = Record<string, unknown>

async function leerOCrearCaso(c: SupabaseClient, usuarioId: string) {
  const { data, error } = await c
    .from('casos')
    .select('id, datos')
    .is('eliminado_en', null)
    .order('creado_en', { ascending: true })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  if (data) return { id: data.id as string, datos: (data.datos ?? {}) as DatosCaso }

  const nuevo = await c.from('casos').insert({ dueno_id: usuarioId }).select('id, datos').single()
  if (nuevo.error) throw nuevo.error
  return { id: nuevo.data.id as string, datos: (nuevo.data.datos ?? {}) as DatosCaso }
}

// Varias partes de una pantalla piden el caso a la vez: una sola consulta, para no crear dos casos.
const casos = new Map<string, Promise<{ id: string; datos: DatosCaso }>>()

export function obtenerCaso(c: SupabaseClient, usuarioId: string) {
  let promesa = casos.get(usuarioId)
  if (!promesa) {
    promesa = leerOCrearCaso(c, usuarioId)
    // Si falla, la próxima vez se vuelve a intentar.
    promesa.catch(() => casos.delete(usuarioId))
    casos.set(usuarioId, promesa)
  }
  return promesa
}

export const olvidarCasos = () => casos.clear()

// Los guardados van de a uno: dos claves guardadas a la vez no se pisan.
let cola: Promise<unknown> = Promise.resolve()

/** Guarda una clave leyendo antes el estado más reciente, para no borrar lo que escribió otro dispositivo. */
export function guardarClave(c: SupabaseClient, casoId: string, clave: string, valor: unknown) {
  const tarea = cola.then(() => guardar(c, casoId, clave, valor))
  cola = tarea.catch(() => undefined)
  return tarea
}

async function guardar(c: SupabaseClient, casoId: string, clave: string, valor: unknown) {
  const actual = await c.from('casos').select('datos').eq('id', casoId).single()
  if (actual.error) throw actual.error
  const datos = { ...((actual.data.datos ?? {}) as DatosCaso), [clave]: valor }
  const { error } = await c
    .from('casos')
    .update({ datos, actualizado_en: new Date().toISOString() })
    .eq('id', casoId)
  if (error) throw error
}

/** Registra la aceptación del aviso de privacidad, con la versión del texto y la fecha. */
export async function registrarConsentimiento(
  c: SupabaseClient,
  usuarioId: string,
  version: string,
) {
  const actual = await c
    .from('perfiles')
    .select('consentimientos')
    .eq('id', usuarioId)
    .maybeSingle()
  if (actual.error) throw actual.error
  const consentimientos = {
    ...((actual.data?.consentimientos ?? {}) as Record<string, unknown>),
    privacidad: { version, fecha: new Date().toISOString() },
  }
  const { error } = await c
    .from('perfiles')
    .update({ consentimientos, actualizado_en: new Date().toISOString() })
    .eq('id', usuarioId)
  if (error) throw error
}
