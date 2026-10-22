/** API de conversiones de Meta: el mismo evento del píxel, también desde el servidor, para que no se pierda si el navegador lo bloquea. */

export const EVENTOS_CAPI = [
  'ViewContent',
  'Lead',
  'CompleteRegistration',
  'SubmitApplication',
  'Purchase',
] as const
export type EventoCapi = (typeof EVENTOS_CAPI)[number]

export type EntradaCapi = {
  nombre: EventoCapi
  /** El mismo id que usó el píxel en el navegador: Meta lo usa para no contar dos veces. */
  id: string
  url: string
  agente: string
  ip: string | null
  fbp?: string
  fbc?: string
  /** Segundos desde 1970. */
  tiempo: number
}

/** Cuerpo del evento que Meta espera. Sin correo ni teléfono: solo lo técnico del navegador, con permiso de la persona. */
export function armarEventoCapi(e: EntradaCapi) {
  return {
    event_name: e.nombre,
    event_time: e.tiempo,
    event_id: e.id,
    action_source: 'website',
    event_source_url: e.url,
    user_data: {
      client_user_agent: e.agente,
      ...(e.ip ? { client_ip_address: e.ip } : {}),
      ...(e.fbp ? { fbp: e.fbp } : {}),
      ...(e.fbc ? { fbc: e.fbc } : {}),
    },
  }
}
