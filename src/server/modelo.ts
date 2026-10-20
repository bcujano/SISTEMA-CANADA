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
}

export type Respuesta = {
  texto: string
  entrada: number
  salida: number
  proveedor: 'anthropic' | 'openai'
  modelo: string
  /** El proveedor se negó a responder (no es un fallo: no se prueba con otro). */
  rechazada: boolean
  cortada: boolean
}

export class ErrorProveedor extends Error {}

const MODELO_ANTHROPIC = process.env.ASISTENTE_MODELO || 'claude-opus-5-5'
const MODELO_OPENAI = process.env.OPENAI_MODELO || 'gpt-4.1'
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
  Boolean(process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY)

/** Motivo breve de un fallo, para mostrarlo al equipo sin exponer nada sensible. */
export function detalleError(e: unknown) {
  const estado = e instanceof Anthropic.APIError || e instanceof OpenAI.APIError ? e.status : null
  const mensaje = e instanceof Error ? e.message : String(e)
  return `${estado ?? 'sin respuesta'}: ${mensaje.replace(/\s+/g, ' ').slice(0, 200)}`
}

async function conAnthropic(s: Solicitud): Promise<Respuesta> {
  const workspace = process.env.ANTHROPIC_WORKSPACE_ID
  const claude = new Anthropic({
    defaultHeaders: workspace ? { 'anthropic-workspace-id': workspace } : undefined,
  })
  const historial: Anthropic.MessageParam[] = s.mensajes.map((m) => ({ ...m }))
  let texto = ''
  let entrada = 0
  let salida = 0

  for (let vuelta = 0; vuelta < VUELTAS_MAX; vuelta++) {
    const r = await claude.messages
      .stream({
        model: MODELO_ANTHROPIC,
        max_tokens: s.maxTokens,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'medium' },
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
      })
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

async function conOpenAI(s: Solicitud): Promise<Respuesta> {
  const openai = new OpenAI()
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

/** Pregunta al proveedor principal y, si falla, al de respaldo. Si fallan todos, lanza con el detalle. */
export async function generarTexto(s: Solicitud): Promise<Respuesta> {
  const intentos: [string, () => Promise<Respuesta>][] = []
  if (process.env.ANTHROPIC_API_KEY) intentos.push(['anthropic', () => conAnthropic(s)])
  if (process.env.OPENAI_API_KEY) intentos.push(['openai', () => conOpenAI(s)])
  if (intentos.length === 0) throw new ErrorProveedor('No hay llave de IA configurada.')

  const errores: string[] = []
  for (const [nombre, llamar] of intentos) {
    try {
      return await llamar()
    } catch (e) {
      console.error(`ia:${nombre}`, detalleError(e))
      errores.push(`${nombre} ${detalleError(e)}`)
    }
  }
  throw new ErrorProveedor(errores.join(' · '))
}
