import 'server-only'
import Anthropic from '@anthropic-ai/sdk'
import { z } from 'zod'
import { contextoDelCaso } from '@/lib/asistente/contexto'
import { INSTRUCCIONES } from '@/lib/asistente/sistema'
import { esEstrategia } from '@/lib/estrategia/esquema'
import { autorizar, type Falla, falla, registrarUso, usadasHoy } from './acceso'
import { clienteClaude, detalleError } from './modelo'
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

export type Resultado = { ok: true; texto: string; restantes: number } | Falla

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

export async function responder(
  token: string,
  mensajes: z.infer<typeof MensajesEntrada>['mensajes'],
): Promise<Resultado> {
  const acceso = await autorizar(token)
  if (!acceso.ok) return acceso
  if (mensajes[mensajes.length - 1]?.role !== 'user') return falla(400, 'Falta tu pregunta.')

  const usadas = await usadasHoy(acceso, 'chat')
  if (typeof usadas !== 'number') return usadas
  if (usadas >= TOPE_DIARIO) {
    return falla(429, `Llegaste al tope de ${TOPE_DIARIO} consultas de hoy. Mañana se renueva.`)
  }

  const [rondas, ultima] = await Promise.all([
    leerRondas(),
    acceso.db
      .from('estrategias')
      .select('resultado')
      .order('creado_en', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ])
  const estrategia = esEstrategia(ultima.data?.resultado) ? ultima.data.resultado : null
  const contexto = contextoDelCaso(
    acceso.datos,
    rondas.ok ? rondas.rondas : [],
    acceso.hoy,
    estrategia,
  )

  try {
    const { texto, entrada, salida } = await consultar(contexto, mensajes)
    await registrarUso(acceso, 'chat', entrada, salida)
    return { ok: true, texto, restantes: Math.max(TOPE_DIARIO - usadas - 1, 0) }
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) {
      return falla(429, 'Hay mucha demanda en este momento. Intenta de nuevo en un minuto.')
    }
    if (e instanceof Anthropic.APIError) {
      console.error('asistente: error del proveedor', detalleError(e))
      return falla(
        502,
        `No pudimos consultar al asistente. Intenta de nuevo en unos minutos. (${detalleError(e)})`,
      )
    }
    throw e
  }
}

async function consultar(contexto: string, mensajes: z.infer<typeof MensajesEntrada>['mensajes']) {
  const claude = clienteClaude()
  const historial: Anthropic.MessageParam[] = mensajes.map((m) => ({
    role: m.role,
    content: m.content,
  }))
  let texto = ''
  let entrada = 0
  let salida = 0

  for (let vuelta = 0; vuelta < VUELTAS_MAX; vuelta++) {
    const r = await claude.messages
      .stream({
        model: MODELO,
        max_tokens: 8000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'medium' },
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
