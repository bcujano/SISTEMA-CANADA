import 'server-only'
import Anthropic from '@anthropic-ai/sdk'

/**
 * Puerta única al proveedor de IA. Las llaves de organización (sin workspace propio) exigen indicar
 * el workspace en cada llamada: se toma de ANTHROPIC_WORKSPACE_ID si existe.
 */
export function clienteClaude() {
  const workspace = process.env.ANTHROPIC_WORKSPACE_ID
  return new Anthropic({
    defaultHeaders: workspace ? { 'anthropic-workspace-id': workspace } : undefined,
  })
}

/** Motivo breve del fallo del proveedor, para mostrarlo al equipo sin exponer nada sensible. */
export function detalleError(e: InstanceType<typeof Anthropic.APIError>) {
  return `${e.status ?? 'sin respuesta'}: ${e.message.replace(/\s+/g, ' ').slice(0, 220)}`
}
