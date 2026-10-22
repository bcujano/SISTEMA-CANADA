import 'server-only'

/**
 * Ajustes del sitio (diseño de la página de inicio, tema del sistema y sus cambios). Se leen con la llave
 * pública y se guardan en caché un minuto, así el sitio sigue siendo estático y el cambio se nota casi al
 * instante. Sin cuentas configuradas o si falla la lectura, el sitio usa los valores iniciales.
 */
export { CLAVES_AJUSTE } from './claves-ajuste'

export async function leerAjustes(): Promise<Record<string, string>> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const llave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!url || !llave) return {}
  try {
    const r = await fetch(`${url}/rest/v1/ajustes_sitio?select=clave,valor`, {
      // Las llaves nuevas («sb_publishable_…») no son JWT: mandarlas como Bearer hace que la base rechace todo.
      headers: llave.startsWith('eyJ')
        ? { apikey: llave, Authorization: `Bearer ${llave}` }
        : { apikey: llave },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    })
    if (!r.ok) return {}
    const filas = (await r.json()) as { clave: string; valor: string }[]
    return Object.fromEntries(filas.map((f) => [f.clave, f.valor]))
  } catch {
    return {}
  }
}
