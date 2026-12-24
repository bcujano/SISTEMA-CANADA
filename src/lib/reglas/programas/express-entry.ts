import { FUENTE_FONDOS } from '../datos/fuentes'
import { FUENTES_PROGRAMAS as F, REQUISITOS_2026_10 as R } from '../datos/programas-2026-10'
import type { ResultadoFSW } from '../fsw'
import {
  cumple,
  educacionAlMenos,
  evaluacion,
  falta,
  idiomaAlcanza,
  type PerfilProgramas,
  pasoGrande,
  pregunta,
  type Requisito,
  requisitoExperiencia,
  requisitoFondos,
  requisitoIdioma,
  si,
} from './comun'

// En Express Entry quien trabaja en Canadá con permiso y tiene oferta no demuestra fondos.
const exentoFondosEE = (p: PerfilProgramas) => p.permiso_trabajo_canada && p.oferta !== 'ninguna'

export function evaluarFSW(p: PerfilProgramas, grilla: ResultadoFSW) {
  return evaluacion({
    id: 'fsw',
    nombre: 'Trabajador calificado federal',
    oficial: 'Federal Skilled Worker Program (FSW)',
    tipo: 'residencia',
    resumen:
      'Residencia por Express Entry para quien tiene estudios, idioma y experiencia calificada, aunque nunca haya estado en Canadá.',
    requisitos: [
      requisitoIdioma(p, R.fsw.clb_minimo),
      requisitoExperiencia(
        p,
        p.anios_10,
        R.fsw.experiencia_anios,
        R.fsw.ventana_anios,
        R.fsw.teer,
        '1 año continuo de trabajo calificado (TEER 0, 1, 2 o 3) en los últimos 10 años',
        'Sumar 1 año continuo de trabajo pagado en una ocupación TEER 0 a 3 (gerencia, profesional, técnica u oficio calificado).',
      ),
      si(
        educacionAlMenos(p.educacion, 'secundaria'),
        'Secundaria terminada o más, con evaluación de credenciales (ECA) si estudiaste fuera de Canadá',
        'Terminar la secundaria (bachillerato) y pedir la ECA del título.',
      ),
      si(
        grilla.total >= grilla.aprobatorio,
        `Grilla de ${grilla.aprobatorio} puntos sobre 100 (hoy sumas ${grilla.total})`,
        `Subir ${grilla.aprobatorio - grilla.total} puntos en la grilla: lo que más suma es el idioma y los años de experiencia.`,
      ),
      requisitoFondos(p, undefined, exentoFondosEE(p)),
    ],
    notas: [],
    fuentes: [F.fsw, F.idiomas_ee, FUENTE_FONDOS],
  })
}

export function evaluarCEC(p: PerfilProgramas) {
  const texto =
    '1 año de trabajo calificado en Canadá (TEER 0 a 3), con permiso, en los últimos 3 años'
  let experiencia: Requisito
  if (p.canada_3 === null) {
    experiencia = pregunta(texto, '¿Cuántos años trabajaste en Canadá en los últimos 3 años?')
  } else if (p.canada_3 < R.cec.experiencia_anios) {
    experiencia = pasoGrande(
      falta(
        texto,
        'Trabajar 1 año en Canadá con permiso de trabajo en una ocupación TEER 0 a 3 (por ejemplo, después de estudiar allí).',
      ),
    )
  } else if (p.teer === null) {
    experiencia = pregunta(texto, '¿Qué nivel (TEER) tiene tu trabajo en Canadá?')
  } else {
    experiencia = si(
      p.teer <= 3,
      texto,
      'Pasar a un trabajo TEER 0 a 3 en Canadá y completar 1 año en él.',
    )
  }
  const nivel = p.teer !== null ? R.cec.clb_por_teer[p.teer] : undefined
  const idioma =
    nivel !== undefined
      ? requisitoIdioma(p, nivel)
      : p.teer === null
        ? pregunta(
            'Nivel de idioma según tu ocupación: 7 (TEER 0 y 1) o 5 (TEER 2 y 3)',
            '¿Qué nivel (TEER) tiene tu trabajo?',
          )
        : requisitoIdioma(p, 5)
  return evaluacion({
    id: 'cec',
    nombre: 'Experiencia canadiense',
    oficial: 'Canadian Experience Class (CEC)',
    tipo: 'residencia',
    resumen:
      'Residencia por Express Entry para quien ya trabajó en Canadá. No pide estudios ni fondos.',
    requisitos: [experiencia, idioma],
    notas: [
      'No cuentan el trabajo por cuenta propia, el voluntariado ni el trabajo hecho mientras estudiabas a tiempo completo.',
    ],
    fuentes: [F.cec, F.idiomas_ee],
  })
}

export function evaluarFST(p: PerfilProgramas) {
  const oficio =
    p.oficio_fst === null
      ? pregunta(
          'Experiencia en un oficio calificado aceptado',
          '¿Tu trabajo es un oficio (electricidad, soldadura, plomería, mecánica, construcción, cocina, operación de maquinaria…)?',
        )
      : si(
          p.oficio_fst,
          'Experiencia en un oficio calificado aceptado',
          'Formarte y trabajar en un oficio de los grupos que acepta el programa: es la vía de Express Entry que no pide título universitario.',
        )
  const experiencia =
    p.anios_5 === null
      ? pregunta(
          '2 años en ese oficio en los últimos 5 años',
          '¿Cuántos años trabajaste en los últimos 5 años?',
        )
      : si(
          p.anios_5 >= R.fst.experiencia_anios,
          '2 años en ese oficio en los últimos 5 años',
          'Completar 2 años de trabajo a tiempo completo en el mismo oficio.',
        )
  const idioma = si(
    idiomaAlcanza(p, R.fst.clb),
    'Idioma: nivel 5 en habla y escucha, y 4 en lectura y escritura',
    'Llegar a nivel 5 en habla y escucha y 4 en lectura y escritura (IELTS, CELPIP, PTE Core, TEF o TCF).',
  )
  const oferta = si(
    p.certificado_oficio || p.oferta !== 'ninguna',
    'Oferta de empleo de 1 año o certificado de oficio de una provincia',
    'Conseguir una oferta de empleo a tiempo completo por al menos 1 año, o el certificado de tu oficio emitido por una provincia.',
  )
  return evaluacion({
    id: 'fst',
    nombre: 'Oficios calificados federal',
    oficial: 'Federal Skilled Trades Program (FST)',
    tipo: 'residencia',
    resumen:
      'Residencia por Express Entry para oficios. No pide estudios y el idioma mínimo es más bajo que en FSW.',
    requisitos: [
      pasoGrande(oficio),
      experiencia,
      idioma,
      pasoGrande(oferta),
      requisitoFondos(p, undefined, exentoFondosEE(p)),
    ],
    notas: [
      'Toda la experiencia tiene que ser en la misma ocupación y en un país donde estabas habilitado para ejercer ese oficio.',
    ],
    fuentes: [F.fst, F.idiomas_ee, FUENTE_FONDOS],
  })
}

export function evaluarPNP(p: PerfilProgramas) {
  return evaluacion({
    id: 'pnp',
    nombre: 'Nominación provincial',
    oficial: 'Provincial Nominee Program (PNP)',
    tipo: 'residencia',
    resumen:
      'Once provincias y territorios eligen a quién nominar con sus propios requisitos. Dentro de Express Entry, la nominación suma 600 puntos.',
    requisitos: [
      p.nominacion
        ? cumple('Nominación de una provincia o territorio')
        : pasoGrande(
            falta(
              'Nominación de una provincia o territorio',
              'Revisar las corrientes de cada provincia: algunas buscan ocupaciones o idiomas concretos y otras piden oferta de empleo.',
            ),
          ),
    ],
    notas: [
      'Participan Alberta, Columbia Británica, Manitoba, Nuevo Brunswick, Terranova y Labrador, Territorios del Noroeste, Nueva Escocia, Ontario, Isla del Príncipe Eduardo, Saskatchewan y Yukón. Quebec y Nunavut no tienen este programa.',
    ],
    fuentes: [F.pnp],
  })
}
