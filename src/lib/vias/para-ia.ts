import { catalogoComoTexto } from '.'

/**
 * El catálogo de vías como bloque fijo de instrucciones (se guarda en caché del proveedor). Le da a la IA
 * el estado vigente de cada vía con su fuente, para que no recomiende puertas cerradas ni invente requisitos.
 */
export const CATALOGO_PARA_IA = `# Catálogo de vías del sistema (revisado con fuentes; úsalo antes que tu memoria)
Cada vía trae su estado (abierta, limitada, pausada, cerrada, temporal) y de dónde sale. Si una vía está cerrada o pausada, no la recomiendes: dilo y ofrece la alternativa. Lo marcado «prensa» o «sin_verificar» va siempre como «por verificar en la fuente oficial». Si una vía que conoces no está aquí, puedes mencionarla como «por verificar».
${catalogoComoTexto()}`
