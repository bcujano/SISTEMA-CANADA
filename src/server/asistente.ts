import 'server-only'
import Anthropic from '@anthropic-ai/sdk'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { z } from 'zod'
import { puedeUsarAsistente } from '@/lib/asistente/acceso'
import { contextoDelCaso, type DatosCaso } from '@/lib/asistente/contexto'
import { INSTRUCCIONES } from '@/lib/asistente/sistema'
import { leerRondas } from './rondas'

/**
 * El asistente: valida a la persona con su propia sesión, comprueba su plan, su consentimiento y su
 * tope diario, arma su contexto con los cálculos del motor y llama al modelo. Todo lo que lee de la
 * base pasa por la seguridad por fila: solo ve lo suyo.
 */

export const MensajesEntrada = z.object({
  mensajes: z
    .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().min(1).max(4000) }))
    .min(1)
    .max(30),
})

export type Resultado =
  | { ok: true; texto: string; restantes: number }
  | { ok: false; estado: number; mensaje: string }

const falla = (estado: number, mensaje: string): Resultado => ({ ok: false, estado, mensaje })

const MODELO = process.env.ASISTENTE_MODELO || 'claude-opus-5-5'
const TOPE_DIARIO = Number(process.env.ASISTENTE_TOPE_DIARIO || 20)
const CON_BUSQUEDA = process.env.ASISTENTE_BUSQUEDA === '1'
const VUELTAS_MAX = 4

const DOMINIOS_OFICIALES = [
  'canada.ca',
  'gc.ca',
  'ontario.ca',
  'gov.bc.ca',
  'alberta.ca',
  'quebec.ca',
]

function clienteDeLaPersona(token: string): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const llave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!url || !llave) return null
  return createClient(url, llave, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

export async function responder(
  token: string,
  mensajes: z.infer<typeof MensajesEntrada>['mensajes'],
): Promise<Resultado> {
  if (!process.env.ANTHROPIC_API_KEY) {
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
  if (mensajes[mensajes.length - 1]?.role !== 'user') return falla(400, 'Falta tu pregunta.')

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
    return falla(403, 'El asistente es parte del plan Ruta.')
  }
  const datos = (caso.data?.datos ?? {}) as DatosCaso
  if (datos.consentimiento_asistente !== true) {
    return falla(403, 'Antes de usar el asistente debes aceptar cómo usa tus datos.')
  }

  const desde = `${hoy}T00:00:00Z`
  const { count } = await db
    .from('uso_asistente')
    .select('id', { count: 'exact', head: true })
    .gte('creado_en', desde)
  const usadas = count ?? 0
  if (usadas >= TOPE_DIARIO) {
    return falla(429, `Llegaste al tope de ${TOPE_DIARIO} consultas de hoy. Mañana se renueva.`)
  }

  const rondas = await leerRondas()
  const contexto = contextoDelCaso(datos, rondas.ok ? rondas.rondas : [], hoy)

  try {
    const { texto, entrada, salida } = await consultar(contexto, mensajes)
    await db
      .from('uso_asistente')
      .insert({ usuario_id: usuario.id, tokens_entrada: entrada, tokens_salida: salida })
    return { ok: true, texto, restantes: Math.max(TOPE_DIARIO - usadas - 1, 0) }
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) {
      return falla(429, 'Hay mucha demanda en este momento. Intenta de nuevo en un minuto.')
    }
    if (e instanceof Anthropic.APIError) {
      console.error('asistente: error del proveedor', e.status)
      return falla(502, 'No pudimos consultar al asistente. Intenta de nuevo en unos minutos.')
    }
    throw e
  }
}

async function consultar(contexto: string, mensajes: z.infer<typeof MensajesEntrada>['mensajes']) {
  const claude = new Anthropic()
  const historial: Anthropic.Beta.BetaMessageParam[] = mensajes.map((m) => ({
    role: m.role,
    content: m.content,
  }))
  let texto = ''
  let entrada = 0
  let salida = 0

  for (let vuelta = 0; vuelta < VUELTAS_MAX; vuelta++) {
    const r = await claude.beta.messages
      .stream({
        model: MODELO,
        max_tokens: 8000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'medium' },
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system: [
          { type: 'text', text: INSTRUCCIONES, cache_control: { type: 'ephemeral' } },
          { type: 'text', text: contexto, cache_control: { type: 'ephemeral' } },
        ],
        tools: CON_BUSQUEDA
          ? [
              {
                type: 'web_search_20260209',
                name: 'web_search',
                max_uses: 4,
                allowed_domains: DOMINIOS_OFICIALES,
              },
            ]
          : [],
        messages: historial,
      })
      .finalMessage()

    entrada += r.usage.input_tokens + (r.usage.cache_read_input_tokens ?? 0)
    salida += r.usage.output_tokens
    for (const b of r.content) if (b.type === 'text') texto += b.text

    if (r.stop_reason === 'refusal') {
      return {
        texto:
          'No puedo ayudarte con eso. Si es un asunto de inmigración a Canadá, reformula tu pregunta.',
        entrada,
        salida,
      }
    }
    if (r.stop_reason !== 'pause_turn') {
      if (r.stop_reason === 'max_tokens')
        texto += '\n\n(La respuesta se cortó por largo. Pídeme que continúe.)'
      break
    }
    historial.push({ role: 'assistant', content: r.content })
  }
  return { texto: texto.trim(), entrada, salida }
}
