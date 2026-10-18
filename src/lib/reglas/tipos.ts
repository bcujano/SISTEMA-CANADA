/**
 * Tipos del motor de reglas. El motor es puro: recibe el perfil y un conjunto de reglas
 * vigentes, y devuelve el resultado con su cuenta. Nunca lee red ni base de datos.
 */

/** De dónde sale una regla. Sin fuente oficial verificada, una regla no entra en cálculos. */
export type Fuente = {
  organismo: 'IRCC' | 'ESDC' | 'StatCan' | 'Gaceta de Canadá'
  titulo: string
  url: string
  /** Fecha en que una persona o sesión leyó la fuente y confirmó los valores (AAAA-MM-DD). */
  verificado_en: string
  /** Fecha de modificación que declara la propia página, si la muestra. */
  fecha_pagina: string | null
}

export type Vigencia = {
  /** Primer día en que rige (AAAA-MM-DD). */
  desde: string
  /** Último día en que rige, o null si sigue vigente. */
  hasta: string | null
}

/** Las cuatro habilidades que miden todas las pruebas de idioma aceptadas. */
export type Habilidad = 'habla' | 'escucha' | 'lectura' | 'escritura'
export const HABILIDADES: readonly Habilidad[] = ['habla', 'escucha', 'lectura', 'escritura']

/** Nivel CLB (inglés) o NCLC (francés) por habilidad; 0 = sin prueba o por debajo de 4. */
export type NivelesIdioma = Record<Habilidad, number>

export type NivelEducacion =
  | 'ninguna'
  | 'secundaria'
  | 'postsecundaria_1'
  | 'postsecundaria_2'
  | 'licenciatura'
  | 'dos_o_mas'
  | 'maestria'
  | 'doctorado'

/** Una línea de la cuenta: qué factor, cuántos puntos y por qué. */
export type Linea = {
  factor: string
  puntos: number
  detalle: string
}

export type Resultado = {
  total: number
  lineas: Linea[]
  fuentes: Fuente[]
  /** Reglas usadas, para guardar con la evaluación y reproducirla después. */
  version_reglas: string
}
