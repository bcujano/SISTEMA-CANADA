import type { Entrada, Pais } from './senales'
import type { Lectura } from './tipos'

export const aplica = (porque: string): Lectura => ({ nivel: 'aplica', porque })
export const posible = (porque: string, cambiaria?: string): Lectura => ({
  nivel: 'posible',
  porque,
  cambiaria,
})
export const falta = (porque: string): Lectura => ({ nivel: 'falta_dato', porque })
export const noHoy = (porque: string, cambiaria: string): Lectura => ({
  nivel: 'no_hoy',
  porque,
  cambiaria,
})

export const tieneNac = (e: Entrada, ...p: Pais[]) => e.nacionalidades.some((n) => p.includes(n))
export const sinNac = (e: Entrada) => e.nacionalidades.length === 0

/** Para vías cerradas o pausadas: se muestran igual, para que nadie pague por una puerta que no existe. */
export const cerrada = (cambiaria: string) => (): Lectura =>
  noHoy('No recibe solicitudes nuevas hoy. Desconfía de quien te la venda.', cambiaria)

export const frances = (e: Entrada) => e.frances === 'intermedio' || e.frances === 'avanzado'
export const ingles = (e: Entrada) => e.ingles === 'intermedio' || e.ingles === 'avanzado'
