import { z } from 'zod'
import { pixelValido } from '@/lib/ajustes-sitio'
import { armarEventoCapi, EVENTOS_CAPI } from '@/lib/medicion/capi'
import { CLAVES_AJUSTE, leerAjustes } from '@/server/ajustes'

export const runtime = 'nodejs'

const Cuerpo = z.object({
  nombre: z.enum(EVENTOS_CAPI),
  id: z.string().min(8).max(64),
  url: z.string().url().max(500),
  fbp: z.string().max(100).optional(),
  fbc: z.string().max(200).optional(),
})

/**
 * Reenvía a Meta un evento que la persona ya aceptó medir (el navegador solo llama aquí tras el
 * consentimiento). Necesita el token de la API de conversiones en META_CAPI_TOKEN (nunca va al navegador).
 * Sin token o sin píxel configurado, no hace nada.
 */
export async function POST(req: Request) {
  const token = process.env.META_CAPI_TOKEN?.trim()
  const parsed = Cuerpo.safeParse(await req.json().catch(() => null))
  if (!token || !parsed.success) return new Response(null, { status: 204 })

  const ajustes = await leerAjustes()
  const pixel =
    pixelValido(ajustes[CLAVES_AJUSTE.pixelMeta]) ||
    pixelValido(process.env.NEXT_PUBLIC_META_PIXEL_ID)
  if (!pixel) return new Response(null, { status: 204 })

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null
  const evento = armarEventoCapi({
    ...parsed.data,
    agente: req.headers.get('user-agent') ?? '',
    ip,
    tiempo: Math.floor(Date.now() / 1000),
  })
  try {
    await fetch(`https://graph.facebook.com/v21.0/${pixel}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [evento], access_token: token }),
      signal: AbortSignal.timeout(5000),
    })
  } catch {
    // Medir nunca debe romper la pantalla.
  }
  return new Response(null, { status: 204 })
}
