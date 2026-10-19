import { nivelesDe, SIN_PRUEBA } from './reglas/clb'
import type { PerfilCRS } from './reglas/crs'
import { PRUEBAS, type Prueba } from './reglas/datos/idiomas-2026-10'
import type { PerfilFSW } from './reglas/fsw'
import type { Habilidad, NivelEducacion, NivelesIdioma } from './reglas/tipos'

/**
 * Lo que la persona llena en la calculadora, y su conversión a los perfiles que usa el motor.
 * Las notas se guardan tal cual las escribe; la conversión a CLB/NCLC la hace el motor.
 */

export type Notas = Record<Habilidad, string>

export type PruebaIdioma = { prueba: Prueba | 'ninguna'; notas: Notas }

export type Formulario = {
  edad: string
  con_pareja: boolean
  educacion: NivelEducacion
  idioma_1: PruebaIdioma
  idioma_2: PruebaIdioma
  experiencia_extranjera: string
  experiencia_canada: string
  certificado: boolean
  hermano: boolean
  nominacion: boolean
  estudios_canada: PerfilCRS['estudios_canada']
  pareja_educacion: NivelEducacion
  pareja_idioma: PruebaIdioma
  pareja_experiencia_canada: string
}

const notasVacias = (): Notas => ({ habla: '', escucha: '', lectura: '', escritura: '' })

export const FORMULARIO_INICIAL: Formulario = {
  edad: '',
  con_pareja: false,
  educacion: 'licenciatura',
  idioma_1: { prueba: 'ielts_general', notas: notasVacias() },
  idioma_2: { prueba: 'ninguna', notas: notasVacias() },
  experiencia_extranjera: '0',
  experiencia_canada: '0',
  certificado: false,
  hermano: false,
  nominacion: false,
  estudios_canada: 'ninguno',
  pareja_educacion: 'licenciatura',
  pareja_idioma: { prueba: 'ninguna', notas: notasVacias() },
  pareja_experiencia_canada: '0',
}

const numero = (texto: string) => {
  const n = Number(texto.replace(',', '.'))
  return Number.isFinite(n) && n >= 0 ? n : 0
}

export function niveles(p: PruebaIdioma): NivelesIdioma {
  if (p.prueba === 'ninguna') return SIN_PRUEBA
  return nivelesDe(p.prueba, {
    habla: numero(p.notas.habla),
    escucha: numero(p.notas.escucha),
    lectura: numero(p.notas.lectura),
    escritura: numero(p.notas.escritura),
  })
}

const idiomaDePrueba = (p: PruebaIdioma) =>
  p.prueba === 'ninguna' ? null : PRUEBAS[p.prueba].idioma

/** Datos que faltan para calcular, en palabras de la persona. Vacío = se puede calcular. */
export function faltantes(f: Formulario): string[] {
  const lista: string[] = []
  const edad = Number(f.edad)
  if (!f.edad || !Number.isInteger(edad) || edad < 16 || edad > 80) lista.push('Tu edad')
  const primero = idiomaDePrueba(f.idioma_1)
  if (primero && Object.values(f.idioma_1.notas).some((n) => n.trim() === '')) {
    lista.push('Las cuatro notas de tu prueba de idioma')
  }
  const segundo = idiomaDePrueba(f.idioma_2)
  if (segundo && segundo === primero) {
    lista.push('La segunda prueba debe ser del otro idioma oficial (inglés o francés)')
  }
  return lista
}

export function aPerfilCRS(f: Formulario): PerfilCRS {
  const primero = idiomaDePrueba(f.idioma_1) ?? 'ingles'
  const segundo = idiomaDePrueba(f.idioma_2)
  return {
    edad: Math.floor(numero(f.edad)),
    pareja: f.con_pareja
      ? {
          educacion: f.pareja_educacion,
          idioma: niveles(f.pareja_idioma),
          experiencia_canada_anios: numero(f.pareja_experiencia_canada),
        }
      : null,
    educacion: f.educacion,
    primer_idioma: primero,
    niveles_primer_idioma: niveles(f.idioma_1),
    niveles_segundo_idioma: segundo && segundo !== primero ? niveles(f.idioma_2) : null,
    experiencia_canada_anios: numero(f.experiencia_canada),
    experiencia_extranjera_anios: numero(f.experiencia_extranjera),
    certificado_calificacion: f.certificado,
    nominacion_provincial: f.nominacion,
    hermano_en_canada: f.hermano,
    estudios_canada: f.estudios_canada,
  }
}

/**
 * La calculadora rápida no pregunta todo lo que pide FSW: se asume la experiencia extranjera como
 * calificada y sin oferta de empleo. La pantalla lo dice junto al resultado.
 */
export function aPerfilFSW(f: Formulario): PerfilFSW {
  const crs = aPerfilCRS(f)
  return {
    edad: crs.edad,
    educacion: crs.educacion,
    niveles_primer_idioma: crs.niveles_primer_idioma,
    niveles_segundo_idioma: crs.niveles_segundo_idioma,
    experiencia_calificada_anios: crs.experiencia_extranjera_anios + crs.experiencia_canada_anios,
    empleo_acordado: false,
    adaptabilidad: {
      idioma_pareja_clb4: crs.pareja !== null && Math.min(...Object.values(crs.pareja.idioma)) >= 4,
      // FSW pide 2 años o más de estudio a tiempo completo; «1 o 2 años» no alcanza a confirmarlo.
      estudio_propio_canada: crs.estudios_canada === '3_o_mas',
      estudio_pareja_canada: false,
      trabajo_propio_canada: crs.experiencia_canada_anios >= 1,
      trabajo_pareja_canada: (crs.pareja?.experiencia_canada_anios ?? 0) >= 1,
      familiar_en_canada: crs.hermano_en_canada,
    },
  }
}
