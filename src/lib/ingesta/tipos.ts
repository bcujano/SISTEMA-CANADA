/**
 * Formatos de los datos oficiales ya procesados. Los escribe `scripts/ingesta/ejecutar.ts`
 * en `public/datos/` y los leen las pantallas; todo número sale de un archivo oficial del
 * Gobierno de Canadá (Licencia de Gobierno Abierto – Canadá), citado en `fuente`.
 */

export type FuenteDato = {
  titulo: string
  url: string
  /** Fecha en que el script leyó el archivo oficial (AAAA-MM-DD). */
  leido_en: string
  /** Periodo que cubre el archivo, tal como lo declara el propio archivo. */
  periodo: string
}

/** Una ocupación en la que un empleador recibió un LMIA positivo. */
export type OcupacionEmpleador = {
  /** Código NOC 2021 de 5 dígitos. */
  noc: string
  /** Aprobaciones y puestos sumados en los trimestres leídos. */
  lmias: number
  puestos: number
}

/** Un empleador que recibió al menos un LMIA positivo en los trimestres leídos. */
export type Empleador = {
  nombre: string
  ciudad: string
  provincia: string
  /** Código postal si el archivo lo trae. */
  postal: string
  ocupaciones: OcupacionEmpleador[]
  /** Corrientes del programa: alto salario, bajo salario, agrícola, cuidadores… */
  corrientes: string[]
  /** Trimestres (por ejemplo «2026T1») en que apareció. */
  trimestres: string[]
  lmias: number
  puestos: number
}

export type ArchivoEmpleadores = {
  fuentes: FuenteDato[]
  /** Nombres de las ocupaciones por código NOC, para no repetirlos en cada fila. */
  nocs: Record<string, string>
  empleadores: Empleador[]
}

export type ResumenSalario = { n: number; p25: number; mediana: number; p75: number }

export type DemandaOcupacion = {
  nombre: string
  /** Avisos publicados en el último mes leído y vacantes que declaran. */
  avisos: number
  vacantes: number
  /** Avisos por mes, del más antiguo al más reciente (mismos meses que `meses`). */
  serie: number[]
  por_provincia: Record<string, { avisos: number; vacantes: number }>
  /** Ciudades con más avisos del último mes. */
  ciudades: { ciudad: string; provincia: string; avisos: number }[]
  /** Solo de avisos con salario por hora; no incluye los que pagan por año. */
  salario_hora: ResumenSalario | null
  tiempo_completo: number
}

export type ArchivoDemanda = {
  fuentes: FuenteDato[]
  meses: string[]
  total_avisos: number
  ocupaciones: Record<string, DemandaOcupacion>
}

/** El TEER de la NOC 2021 es el segundo dígito del código de 5 dígitos (estructura de StatCan). */
export function teerDeNoc(noc: string): number | null {
  const d = noc[1]
  return d !== undefined && /^[0-5]$/.test(d) && noc.length === 5 ? Number(d) : null
}
