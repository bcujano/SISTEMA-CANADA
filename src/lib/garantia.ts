import { diagnosticar, type FormularioDiagnostico } from './perfil-diagnostico'
import { faltantes } from './perfil-formulario'
import type { Prospecto } from './prospectos'

/**
 * Garantía de devolución: las condiciones son reglas de negocio (no datos migratorios) y salen de
 * aquí, no de un texto. Devolvemos el dinero a quien trabajó de verdad con la herramienta durante
 * la ventana y aun así no vio resultados; no a quien no hizo la tarea. Borrador pendiente de
 * revisión legal.
 */

export const VENTANA_DIAS = 14
export const DIAS_ACTIVOS_MIN = 12
export const CONTACTOS_MIN = 500
export const PROVINCIAS_MIN = 3

export type Condicion = {
  id: string
  titulo: string
  cumple: boolean
  actual: number
  meta: number
}

export type Garantia = {
  inicio: string | null
  /** Días de la ventana que ya pasaron (1 a 14); 0 si aún no empieza. */
  diaDeVentana: number
  condiciones: Condicion[]
  cumpleTodo: boolean
}

const MS_DIA = 86_400_000
const dias = (a: string, b: string) =>
  Math.floor((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / MS_DIA)

/** Días distintos con movimiento en la lista, dentro de la ventana que arranca en `inicio`. */
export function diasActivos(lista: Prospecto[], inicio: string): number {
  const vistos = new Set<string>()
  for (const p of lista) {
    const d = dias(inicio, p.actualizado)
    if (d >= 0 && d < VENTANA_DIAS) vistos.add(p.actualizado)
  }
  return vistos.size
}

export function evaluarGarantia(
  perfil: FormularioDiagnostico,
  lista: Prospecto[],
  hoy: string,
): Garantia {
  const fechas = lista.map((p) => p.actualizado).sort()
  const inicio = fechas[0] ?? null
  const dentro = inicio
    ? lista.filter((p) => {
        const d = dias(inicio, p.actualizado)
        return d >= 0 && d < VENTANA_DIAS
      })
    : []
  const contactados = dentro.filter((p) => p.etapa !== 'por_contactar' && p.etapa !== 'descartado')
  const provincias = new Set(contactados.map((p) => p.provincia).filter(Boolean))
  const perfilListo =
    faltantes(perfil).length === 0 &&
    perfil.pais !== '' &&
    diagnosticar(perfil).caminos.every((c) => c.estado !== 'falta_dato')
  const activos = inicio ? diasActivos(lista, inicio) : 0

  const condiciones: Condicion[] = [
    {
      id: 'perfil',
      titulo: 'Perfil y mapa completos, sin datos pendientes',
      cumple: perfilListo,
      actual: perfilListo ? 1 : 0,
      meta: 1,
    },
    {
      id: 'dias',
      titulo: `Trabajaste en el sistema al menos ${DIAS_ACTIVOS_MIN} de los ${VENTANA_DIAS} días`,
      cumple: activos >= DIAS_ACTIVOS_MIN,
      actual: activos,
      meta: DIAS_ACTIVOS_MIN,
    },
    {
      id: 'contactos',
      titulo: `Contactaste a ${CONTACTOS_MIN} empleadores o más`,
      cumple: contactados.length >= CONTACTOS_MIN,
      actual: contactados.length,
      meta: CONTACTOS_MIN,
    },
    {
      id: 'provincias',
      titulo: `Tu lista abarca al menos ${PROVINCIAS_MIN} provincias`,
      cumple: provincias.size >= PROVINCIAS_MIN,
      actual: provincias.size,
      meta: PROVINCIAS_MIN,
    },
  ]
  return {
    inicio,
    diaDeVentana: inicio ? Math.min(Math.max(dias(inicio, hoy) + 1, 1), VENTANA_DIAS) : 0,
    condiciones,
    cumpleTodo: condiciones.every((c) => c.cumple),
  }
}
