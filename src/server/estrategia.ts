import 'server-only'
import Anthropic from '@anthropic-ai/sdk'
import { contextoDelCaso } from '@/lib/asistente/contexto'
import { INSTRUCCIONES } from '@/lib/asistente/sistema'
import { type Estrategia, EstrategiaIA } from '@/lib/estrategia/esquema'
import { conEvidencia } from '@/lib/estrategia/evidencia'
import {
  HISTORIA_INICIAL,
  HISTORIA_MINIMA,
  historiaComoTexto,
  leerHistoria,
} from '@/lib/estrategia/historia'
import { INSTRUCCIONES_ESTRATEGIA } from '@/lib/estrategia/prompt'
import type { ArchivoDemanda, ArchivoEmpleadores } from '@/lib/ingesta/tipos'
import demanda from '../../public/datos/demanda.json'
import empleadores from '../../public/datos/empleadores.json'
import { autorizar, type Falla, falla, registrarUso, usadasHoy } from './acceso'
import { clienteClaude, detalleError } from './modelo'
import { leerRondas } from './rondas'

const MODELO = process.env.ASISTENTE_MODELO || 'claude-opus-5-5'
const TOPE_DIARIO = Number(process.env.ESTRATEGIA_TOPE_DIARIO || 3)

export type Resultado =
  | { ok: true; id: string; creado_en: string; estrategia: Estrategia; restantes: number }
  | Falla

/** El primer objeto JSON de un texto, aunque el modelo lo envuelva en comentarios o código. */
export function extraerJson(texto: string): unknown {
  const i = texto.indexOf('{')
  const j = texto.lastIndexOf('}')
  if (i < 0 || j <= i) throw new Error('La respuesta no trae un objeto JSON.')
  return JSON.parse(texto.slice(i, j + 1))
}

export async function generarEstrategia(token: string): Promise<Resultado> {
  const acceso = await autorizar(token)
  if (!acceso.ok) return acceso

  const historia = leerHistoria(acceso.datos.historia) ?? HISTORIA_INICIAL
  const texto = historiaComoTexto(historia)
  if (texto.length < HISTORIA_MINIMA) {
    return falla(400, 'Cuéntanos un poco más de tu historia para poder armar tu estrategia.')
  }

  const usadas = await usadasHoy(acceso, 'estrategia')
  if (typeof usadas !== 'number') return usadas
  if (usadas >= TOPE_DIARIO) {
    return falla(
      429,
      `Hoy ya generaste ${TOPE_DIARIO} estrategias. Mañana puedes volver a hacerlo.`,
    )
  }

  const rondas = await leerRondas()
  const contexto = contextoDelCaso(acceso.datos, rondas.ok ? rondas.rondas : [], acceso.hoy)
  const pedido = `${contexto}\n\nHISTORIA DE LA PERSONA (con sus palabras)\n${texto}\n\nEscribe la estrategia en el formato JSON indicado.`

  try {
    const { ia, entrada, salida } = await pedir(pedido)
    const estrategia = conEvidencia(
      ia,
      empleadores as unknown as ArchivoEmpleadores,
      demanda as unknown as ArchivoDemanda,
    )
    const guardada = await acceso.db
      .from('estrategias')
      .insert({ usuario_id: acceso.usuario.id, modelo: MODELO, resultado: estrategia })
      .select('id, creado_en')
      .single()
    if (guardada.error) {
      console.error('estrategia: no se pudo guardar', guardada.error.code)
      return falla(503, 'Falta aplicar una actualización de la base de datos. Avisa al equipo.')
    }
    await registrarUso(acceso, 'estrategia', entrada, salida)
    return {
      ok: true,
      id: guardada.data.id as string,
      creado_en: guardada.data.creado_en as string,
      estrategia,
      restantes: Math.max(TOPE_DIARIO - usadas - 1, 0),
    }
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) {
      return falla(429, 'Hay mucha demanda en este momento. Intenta de nuevo en un minuto.')
    }
    if (e instanceof Anthropic.APIError) {
      console.error('estrategia: error del proveedor', detalleError(e))
      return falla(
        502,
        `No pudimos armar tu estrategia. Intenta de nuevo en unos minutos. (${detalleError(e)})`,
      )
    }
    console.error('estrategia: respuesta no válida', e instanceof Error ? e.message : e)
    return falla(502, 'La respuesta no salió completa. Intenta de nuevo.')
  }
}

/** Pide la estrategia y la valida; si el JSON no sirve, un segundo intento con el motivo del fallo. */
async function pedir(pedido: string) {
  const claude = clienteClaude()
  let entrada = 0
  let salida = 0
  let aviso = ''
  for (let intento = 0; intento < 2; intento++) {
    const r = await claude.messages
      .stream({
        model: MODELO,
        max_tokens: 16000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'medium' },
        system: [
          { type: 'text', text: INSTRUCCIONES, cache_control: { type: 'ephemeral' } },
          { type: 'text', text: INSTRUCCIONES_ESTRATEGIA, cache_control: { type: 'ephemeral' } },
        ],
        messages: [{ role: 'user', content: aviso ? `${pedido}\n\n${aviso}` : pedido }],
      })
      .finalMessage()
    entrada += r.usage.input_tokens + (r.usage.cache_read_input_tokens ?? 0)
    salida += r.usage.output_tokens
    if (r.stop_reason === 'refusal') throw new Error('El modelo rechazó la solicitud.')
    const texto = r.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
    try {
      return { ia: EstrategiaIA.parse(extraerJson(texto)), entrada, salida }
    } catch (e) {
      const motivo = e instanceof Error ? e.message.slice(0, 600) : 'formato no válido'
      aviso = `Tu respuesta anterior no cumplió el formato (${motivo}). Responde de nuevo SOLO con el JSON válido.`
      if (intento === 1) throw e
    }
  }
  throw new Error('sin respuesta')
}
