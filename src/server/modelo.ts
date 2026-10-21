import 'server-only'
import Anthropic from '@anthropic-ai/sdk'
import OpenAI from 'openai'

/**
 * Puerta única a los proveedores de IA. Anthropic es el principal; si falla y hay llave de OpenAI,
 * la misma pregunta se repite allá. Quién respondió queda en el resultado. Las llaves de organización
 * de Anthropic (sin workspace propio) exigen indicar el workspace: se toma de ANTHROPIC_WORKSPACE_ID.
 */

export type Turno = { role: 'user' | 'assistant'; content: string }

export type Solicitud = {
  /** Bloques de instrucciones, del más estable al más cambiante (los dos primeros se guardan en caché). */
  sistema: string[]
  mensajes: Turno[]
  maxTokens: number
  /** Búsqueda en sitios oficiales: solo la ofrece Anthropic. */
  busqueda?: boolean
  /** Datos de una persona que no es del equipo: nunca van a un nivel gratuito que los reutiliza. */
  sensible?: boolean
  /** Modelo de Anthropic para esta solicitud (si no, ASISTENTE_MODELO). */
  modelo?: string
  esfuerzo?: 'low' | 'medium' | 'high'
  /** Tope de cada proveedor, en milisegundos, para que el respaldo alcance a responder. */
  limiteMs?: number
  /** Hora límite absoluta (ms desde 1970): a ningún proveedor se le da más tiempo del que queda. */
  hastaMs?: number
}

export type Respuesta = {
  texto: string
  entrada: number
  salida: number
  proveedor: 'anthropic' | 'openai' | 'gemini'
  modelo: string
  /** El proveedor se negó a responder (no es un fallo: no se prueba con otro). */
  rechazada: boolean
  cortada: boolean
}

export class ErrorProveedor extends Error {}

const MODELO_ANTHROPIC = process.env.ASISTENTE_MODELO || 'claude-opus-5-5'
const MARGEN_MS = 15_000
const MINIMO_MS = 20_000

/** Tiempo que puede tardar el proveedor: su tope, sin pasar de la hora límite; 0 si ya no alcanza. */
function presupuesto(s: Solicitud) {
  const tope = s.limiteMs ?? 240_000
  if (s.hastaMs === undefined) return tope
  const queda = s.hastaMs - Date.now() - MARGEN_MS
  return queda < MINIMO_MS ? 0 : Math.min(tope, queda)
}
const MODELO_OPENAI = process.env.OPENAI_MODELO || 'gpt-4.1'
const MODELO_GEMINI = process.env.GEMINI_MODELO || 'gemini-2.5-flash-lite'
const VUELTAS_MAX = 4
const DOMINIOS_OFICIALES = [
  'canada.ca',
  'gc.ca',
  'ontario.ca',
  'gov.bc.ca',
  'alberta.ca',
  'quebec.ca',
]

export const hayLlaveDeIA = () =>
  Boolean(process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY)

/** Motivo breve de un fallo, para mostrarlo al equipo sin exponer nada sensible. */
export function detalleError(e: unknown) {
  const estado = e instanceof Anthropic.APIError || e instanceof OpenAI.APIError ? e.status : null
  const mensaje = e instanceof Error ? e.message : String(e)
  return `${estado ?? 'sin respuesta'}: ${mensaje.replace(/\s+/g, ' ').slice(0, 200)}`
}

async function conAnthropic(s: Solicitud, tiempoMs: number): Promise<Respuesta> {
  const modelo = s.modelo ?? MODELO_ANTHROPIC
  const workspace = process.env.ANTHROPIC_WORKSPACE_ID
  const claude = new Anthropic({
    maxRetries: 0,
    defaultHeaders: workspace ? { 'anthropic-workspace-id': workspace } : undefined,
  })
  const historial: Anthropic.MessageParam[] = s.mensajes.map((m) => ({ ...m }))
  let texto = ''
  let entrada = 0
  let salida = 0

  for (let vuelta = 0; vuelta < VUELTAS_MAX; vuelta++) {
    const r = await claude.messages
      .stream(
        {
          model: modelo,
          max_tokens: s.maxTokens,
          thinking: { type: 'adaptive' },
          output_config: { effort: s.esfuerzo ?? 'medium' },
          system: s.sistema.map((t, i) => ({
            type: 'text' as const,
            text: t,
            ...(i < 2 ? { cache_control: { type: 'ephemeral' as const } } : {}),
          })),
          tools: s.busqueda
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
        },
        { timeout: tiempoMs },
      )
      .finalMessage()
    entrada += r.usage.input_tokens + (r.usage.cache_read_input_tokens ?? 0)
    salida += r.usage.output_tokens
    for (const b of r.content) if (b.type === 'text') texto += b.text
    if (r.stop_reason === 'refusal') {
      return {
        texto,
        entrada,
        salida,
        proveedor: 'anthropic',
        modelo: r.model,
        rechazada: true,
        cortada: false,
      }
    }
    if (r.stop_reason !== 'pause_turn') {
      return {
        texto: texto.trim(),
        entrada,
        salida,
        proveedor: 'anthropic',
        modelo: r.model,
        rechazada: false,
        cortada: r.stop_reason === 'max_tokens',
      }
    }
    historial.push({ role: 'assistant', content: r.content })
  }
  return {
    texto: texto.trim(),
    entrada,
    salida,
    proveedor: 'anthropic',
    modelo: MODELO_ANTHROPIC,
    rechazada: false,
    cortada: false,
  }
}

async function conOpenAI(s: Solicitud, tiempoMs: number): Promise<Respuesta> {
  const openai = new OpenAI({ maxRetries: 0, timeout: tiempoMs })
  const r = await openai.responses.create({
    model: MODELO_OPENAI,
    instructions: s.sistema.join('\n\n'),
    input: s.mensajes.map((m) => ({ role: m.role, content: m.content })),
    max_output_tokens: s.maxTokens,
  })
  return {
    texto: r.output_text.trim(),
    entrada: r.usage?.input_tokens ?? 0,
    salida: r.usage?.output_tokens ?? 0,
    proveedor: 'openai',
    modelo: r.model,
    rechazada: false,
    cortada: r.status === 'incomplete',
  }
}

async function conGemini(s: Solicitud, tiempoMs: number): Promise<Respuesta> {
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODELO_GEMINI}:generateContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY ?? '',
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: s.sistema.join('\n\n') }] },
        contents: s.mensajes.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
        generationConfig: { maxOutputTokens: s.maxTokens },
      }),
      signal: AbortSignal.timeout(tiempoMs),
    },
  )
  if (!r.ok) throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 200)}`)
  const j = (await r.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[]
    usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number }
  }
  const c = j.candidates?.[0]
  const texto = (c?.content?.parts ?? [])
    .map((p) => p.text ?? '')
    .join('')
    .trim()
  if (!texto) throw new Error(`Gemini no devolvió texto (${c?.finishReason ?? 'sin motivo'})`)
  return {
    texto,
    entrada: j.usageMetadata?.promptTokenCount ?? 0,
    salida: j.usageMetadata?.candidatesTokenCount ?? 0,
    proveedor: 'gemini',
    modelo: MODELO_GEMINI,
    rechazada: false,
    cortada: c?.finishReason === 'MAX_TOKENS',
  }
}

/** Orden de los proveedores: IA_ORDEN (por ejemplo «anthropic,openai,gemini»); los sin llave se omiten. */
function ordenDeProveedores(s: Solicitud) {
  const todos: Record<string, [boolean, (tiempoMs: number) => Promise<Respuesta>]> = {
    anthropic: [Boolean(process.env.ANTHROPIC_API_KEY), (t) => conAnthropic(s, t)],
    openai: [Boolean(process.env.OPENAI_API_KEY), (t) => conOpenAI(s, t)],
    // Gemini gratis reutiliza lo que recibe: con datos de clientes solo si la cuenta es de pago.
    gemini: [
      Boolean(process.env.GEMINI_API_KEY) && (!s.sensible || process.env.GEMINI_PAGO === '1'),
      (t) => conGemini(s, t),
    ],
  }
  const orden = (process.env.IA_ORDEN || 'anthropic,openai,gemini').split(',').map((x) => x.trim())
  return orden.flatMap((n) => (todos[n]?.[0] ? [[n, todos[n][1]] as const] : []))
}

/** Pregunta al proveedor principal y, si falla, al de respaldo. Si fallan todos, lanza con el detalle. */
export async function generarTexto(s: Solicitud): Promise<Respuesta> {
  const intentos = ordenDeProveedores(s)
  if (intentos.length === 0)
    throw new ErrorProveedor('No hay llave de IA disponible para esta solicitud.')

  const errores: string[] = []
  for (const [nombre, llamar] of intentos) {
    const tiempo = presupuesto(s)
    if (tiempo === 0) {
      errores.push(`${nombre} sin tiempo`)
      break
    }
    try {
      return await llamar(tiempo)
    } catch (e) {
      console.error(`ia:${nombre}`, detalleError(e))
      errores.push(`${nombre} ${detalleError(e)}`)
    }
  }
  throw new ErrorProveedor(errores.join(' · '))
}
