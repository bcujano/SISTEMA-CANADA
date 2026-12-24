import { diagnosticar, type FormularioDiagnostico } from './perfil-diagnostico'
import { faltantes } from './perfil-formulario'
import { diasDe, fueContactado, type Prospecto } from './prospectos'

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
  return new Set(lista.flatMap(diasDe).filter((dia) => enVentana(inicio, dia))).size
}

const enVentana = (inicio: string, dia: string) => {
  const d = dias(inicio, dia)
  return d >= 0 && d < VENTANA_DIAS
}

/**
 * Meta de contactos: 500, o todos los empleadores de las ocupaciones elegidas si hay menos (la
 * devolución la revisa siempre una persona).
 */
export const metaContactos = (disponibles: number | null) =>
  disponibles && disponibles > 0 ? Math.min(CONTACTOS_MIN, disponibles) : CONTACTOS_MIN

export function evaluarGarantia(
  perfil: FormularioDiagnostico,
  lista: Prospecto[],
  hoy: string,
  disponibles: number | null = null,
): Garantia {
  const fechas = lista.flatMap(diasDe).sort()
  const inicio = fechas[0] ?? null
  const contactados = inicio
    ? lista.filter((p) => fueContactado(p) && enVentana(inicio, p.contactado_en ?? p.actualizado))
    : []
  const meta = metaContactos(disponibles)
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
      titulo:
        meta < CONTACTOS_MIN
          ? `Contactaste a los ${meta} empleadores de tus ocupaciones`
          : `Contactaste a ${CONTACTOS_MIN} empleadores o más`,
      cumple: contactados.length >= meta,
      actual: contactados.length,
      meta,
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
