/**
 * Planes y precios aprobados por Byron (docs/PLAN.md §5). Solo los planes que hoy existen. Hasta abrir las ventas, el acceso es
 * por invitación y no se cobra; los precios son los de lanzamiento.
 */
export type Plan = {
  id: 'explorar' | 'ruta'
  nombre: string
  mensual: number
  anual: number
  para: string
  incluye: string[]
  destacado?: boolean
}

export const PLANES: Plan[] = [
  {
    id: 'explorar',
    nombre: 'Explorar',
    mensual: 0,
    anual: 0,
    para: 'Para ver dónde estás parado hoy.',
    incluye: [
      'Calculadora de puntaje con la cuenta completa',
      'Radar de rondas de Express Entry',
      'Mapa de caminos para tu perfil',
    ],
  },
  {
    id: 'ruta',
    nombre: 'Ruta',
    mensual: 29,
    anual: 249,
    para: 'Para pasar de saber a moverte.',
    destacado: true,
    incluye: [
      'Todo lo de Explorar',
      'Buscador de empleadores con permiso para contratar del extranjero',
      'Lista de seguimiento por etapas y mensajes de contacto',
      'Mercado laboral por ocupación, provincia y ciudad',
      'Asistente virtual con tu caso',
      'Tu estrategia y currículos por perfil, armados con inteligencia artificial',
      'Garantía de devolución de 14 días',
    ],
  },
]

/** Lo que se ahorra pagando al año contra pagar 12 meses seguidos. */
export const ahorroAnual = (p: Plan) => p.mensual * 12 - p.anual

/** Costo diario del plan anual, para ver el precio en perspectiva. */
export const porDia = (p: Plan) => p.anual / 365
